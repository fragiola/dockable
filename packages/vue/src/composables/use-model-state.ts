import type {
    AnyTypes,
    DockableTypes,
    LayoutState,
    Model,
} from "@fragiola/dockable";
import {
    inject,
    type MaybeRefOrGetter,
    type Ref,
    type ShallowRef,
    shallowRef,
    toValue,
    watch,
} from "vue";
import { ModelKey, typedModel } from "../context";

export interface UseModelStateOptions<
    T extends DockableTypes = AnyTypes,
    S = unknown,
> {
    /** the model to read; default: the enclosing `Dockable.Root`'s (then it needs one) */
    model?: MaybeRefOrGetter<Model<T> | undefined>;
    /** whether two selections are the same, so readers are not triggered (`Object.is`) */
    isEqual?: ((a: S, b: S) => boolean) | undefined;
}

/**
 * A value selected from the model's state, as a read-only ref that changes only when the
 * selection changes (`isEqual`, `Object.is` by default). The selector runs once per state, and
 * again when reactive state it reads (a prop, a ref) changes; keep it pure. Inside a
 * `Dockable.Root` it reads the root's model; pass `model` to read one anywhere.
 *
 * ```ts
 * const count = useModelState<Types, number>((state, model) => model.get("all-tabs").length);
 * ```
 */
export function useModelState<T extends DockableTypes = AnyTypes, S = unknown>(
    selector: (state: LayoutState<T>, model: Model<T>) => S,
    options: UseModelStateOptions<T, S> = {},
): Readonly<Ref<S>> {
    const isEqual = options.isEqual ?? Object.is;
    const injected = inject(ModelKey, null);
    const resolve = (): Model<T> => {
        const model =
            toValue(options.model) ??
            (injected ? typedModel<T>(injected) : undefined);
        if (!model) {
            throw new Error(
                "useModelState must be used inside Dockable.Root, or be given a model",
            );
        }
        return model;
    };
    // outside a root and with no model: thrown to the caller, not to a watcher's error handler
    resolve();
    // bumped by every commit of the model, so the selection below runs again
    const commits = shallowRef(0);
    watch(
        resolve,
        (model, _previous, onCleanup) => {
            onCleanup(
                model.subscribe(() => {
                    commits.value++;
                }),
            );
        },
        { immediate: true, flush: "sync" },
    );
    const value = shallowRef() as ShallowRef<S>;
    let selected: Model<T> | undefined;
    // selected in a tracked scope: a commit, another model and any reactive state the selector
    // reads (a prop, a ref) select again
    watch(
        () => {
            commits.value;
            const model = resolve();
            return { model, next: selector(model.state, model) };
        },
        ({ model, next }) => {
            // another model: its selection, whatever `isEqual` says
            if (model !== selected || !isEqual(value.value, next)) {
                value.value = next;
            }
            selected = model;
        },
        { immediate: true, flush: "sync" },
    );
    return value;
}
