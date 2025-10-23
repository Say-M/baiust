import React from "react";

function Link({ href, onClick, ...props }) {
  const navigateTo = (e) => {
    e.preventDefault();
    history.pushState({}, "", href);
    window.dispatchEvent(new PopStateEvent("popstate"));
  };
  return <a href={href} onClick={navigateTo} {...props} />;
}

export default Link;
