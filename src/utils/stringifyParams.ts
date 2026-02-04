export function stringifyParams(params: { [key: string]: unknown }): string {
  const t = Object.entries(params).reduce((previous, current) => {
    if (current[1] === undefined) return previous;
    
    return previous += `&${current[0]}=${current[1]}`
  }, '');

  return t;
}