# paella-core

paella-core is the core library of the Paella Player project, a multi-stream video player specialized in education.

For more details and documentation, please refer to the [paella-player README](https://github.com/polimediaupv/paella-player).

## Error screen styling

The error icon uses `currentColor` and defaults to red (`rgb(210, 0, 0)`),
independently of `--icon-color`. Override only error icons with
`--error-icon-color`; other icons and existing variables are unaffected.

The default icon size follows the player container width: 48px up to 500px,
64px up to 800px, and 96px above 800px. Browsers without container queries use
the viewport width instead. Set `--error-icon-size` to override all breakpoints.

These optional variables can be defined in existing skin stylesheets or on the
embedding page, without changing the skin format or existing variables:

```css
.player-container {
    --error-icon-size: 64px;
    --error-icon-color: #b00020;
}
```
