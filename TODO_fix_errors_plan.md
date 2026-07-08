# TODO: Fix build/lint errors

## Info gathered
- `npm run lint` shows many errors across the repo.
- Real *syntax/parse* errors that will break compilation:
  - `src/Module3.2/Child.jsx` (unexpected token / broken arrow function)
  - `src/Module3.2/Parent.jsx` (`return` outside function)
- Hard reference errors that will break compilation next:
  - `src/Module2/Example5.jsx` (`direction1` not defined)
  - `src/Module3.1/Props/Parent.jsx` (`raj` not defined + JSX tag should be capitalized)
  - `src/Module7.1/ProfileDashboard.jsx` (`Wrapper` not defined + HOC signature issues)
  - `src/Module8/Ex1.jsx` (`useState` not imported)
- Rule error in `src/Module9/Ex3.jsx` (accessing ref in render; should be okay for build, but eslint rule complains).

## Planned edits (high priority first)
1) Fix `src/Module3.2/Child.jsx`
   - Convert to a proper component: `const Child = (props) => (...)`
   - Export default correctly.

2) Fix `src/Module3.2/Parent.jsx`
   - Ensure `return (...)` is inside the `Parent` function.
   - Fix props passed to `Child` (use `name/age` defined in scope).

3) Fix `src/Module2/Example5.jsx`
   - Replace `direction1` with one of `direction` / `direction2` or define `direction1`.

4) Fix `src/Module3.1/Props/Parent.jsx`
   - Use `Child` (capitalized) component name correctly.
   - Provide `raj` from state/variable.

5) Fix `src/Module7.1/ProfileDashboard.jsx`
   - Correct HOC: `function WithUser(WrappedComponent){ return (props)=> ... <WrappedComponent .../> }`
   - Use `WrappedComponent` instead of undefined `Wrapper`.

6) Fix `src/Module8/Ex1.jsx`
   - Import `useState` from React.

7) Fix `src/Module9/Ex3.jsx`
   - Update eslint rule usage: ensure `previousValue.current` is not read during render (store in state or compute previous value in effect).

## After code fixes
- Re-run `npm run lint`.
- Re-run `npm run build`.

