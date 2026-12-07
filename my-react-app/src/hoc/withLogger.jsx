export default function withLogger(WrappedComponent) {
  return function WithLogger(props) {
    console.log("Rendering:", WrappedComponent.name);
    return <WrappedComponent {...props} />;
  };
}
