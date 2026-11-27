// If the 3D badge can't start (no WebGL, physics engine blocked), show the flat badge instead.
import { Component, type ReactNode } from "react";

export default class SafeBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
