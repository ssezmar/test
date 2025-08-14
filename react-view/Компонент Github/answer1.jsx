const Github = (props) => {
  const [data, setData] = React.useState(null);
   
  React.useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
     
    fetch(`${userEndpoint}/${props.username}`, { signal })
      .then(response => response.json())
      .then(setData);
       
    return () => {
      controller.abort();
    }
  }, [props.username])
   
  return props.children(data);
};