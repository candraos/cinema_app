import { useEffect } from "react";

export const useTitle = (title) => {

    useEffect(() => {
        document.title = title;
      })

  return (
    <div>useTitle</div>
  )
}
