import { Component, type ReactNode } from "react";

type Props = { resetKey: string; title: string; body: string; reload: string; children: ReactNode };

/**
 * Last line of defence: if a page ever throws while rendering or unmounting,
 * show a recoverable message instead of a blank screen. It resets itself on
 * the next navigation, so one bad render can't strand the visitor.
 */
export default class ErrorBoundary extends Component<Props, { failedKey: string | null }> {
  state = { failedKey: null as string | null };
  static getDerivedStateFromError() { return { failedKey: "x" }; }
  componentDidCatch(error: unknown) { console.error(error); this.setState({ failedKey: this.props.resetKey }); }
  componentDidUpdate(prev: Props) { if (prev.resetKey !== this.props.resetKey && this.state.failedKey) this.setState({ failedKey: null }); }
  render() {
    if (this.state.failedKey) {
      return (
        <section className="grid min-h-[70svh] place-items-center bg-ink px-6 text-center">
          <div>
            <h1 className="text-4xl grad-text">{this.props.title}</h1>
            <p className="mt-4 text-muted">{this.props.body}</p>
            <button className="btn btn-primary mt-8" onClick={() => location.reload()}>{this.props.reload}</button>
          </div>
        </section>
      );
    }
    return this.props.children;
  }
}
