//# sourceMappingURL=app.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
} from "./gleam.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";

const FILEPATH = "src/app.gleam";

export class Model extends $CustomType {
  constructor(source, code_open, output, shape_value, speed, active, drawings) {
    super();
    this.source = source;
    this.code_open = code_open;
    this.output = output;
    this.shape_value = shape_value;
    this.speed = speed;
    this.active = active;
    this.drawings = drawings;
  }
}
export const Model$Model = (source, code_open, output, shape_value, speed, active, drawings) =>
  new Model(source, code_open, output, shape_value, speed, active, drawings);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$source = (value) => value.source;
export const Model$Model$0 = (value) => value.source;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$1 = (value) => value.code_open;
export const Model$Model$output = (value) => value.output;
export const Model$Model$2 = (value) => value.output;
export const Model$Model$shape_value = (value) => value.shape_value;
export const Model$Model$3 = (value) => value.shape_value;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$4 = (value) => value.speed;
export const Model$Model$active = (value) => value.active;
export const Model$Model$5 = (value) => value.active;
export const Model$Model$drawings = (value) => value.drawings;
export const Model$Model$6 = (value) => value.drawings;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class SetShape extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShape = ($0) => new SetShape($0);
export const Msg$isSetShape = (value) => value instanceof SetShape;
export const Msg$SetShape$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class CreateDrawing extends $CustomType {}
export const Msg$CreateDrawing$const = new CreateDrawing();
export const Msg$CreateDrawing = () => Msg$CreateDrawing$const;
export const Msg$isCreateDrawing = (value) => value instanceof CreateDrawing;

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

const default_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n";

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = false;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = false;

function run_source(shape_slider, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.try_draw(shape_slider, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

function preview(model) {
  let _block;
  let $1 = run_source(model.shape_value, model.source);
  if ($1 instanceof Ok) {
    let paths = $1[0];
    _block = [
      $list.map(
        paths,
        (path) => { return $render.render_path(path, "#60a5fa"); },
      ),
      "",
    ];
  } else {
    let message = $1[0];
    _block = [$List$Empty$const, message];
  }
  let $ = _block;
  let paths = $[0];
  let output = $[1];
  return [
    new Model(
      model.source,
      model.code_open,
      output,
      model.shape_value,
      model.speed,
      model.active,
      model.drawings,
    ),
    $effect.from(
      (_) => {
        $render.reset_clock();
        return $render.set_drawing(paths);
      },
    ),
  ];
}

export function init(_) {
  let $ = $data.load();
  let saved = $[0];
  let drawings = $[1];
  let _block;
  if (drawings instanceof $Empty) {
    _block = $examples.all;
  } else {
    let $1 = $list.key_find(drawings, $examples.orbital_bloom[0]);
    if ($1 instanceof Ok) {
      _block = drawings;
    } else {
      _block = $list.append(
        drawings,
        listPrepend($examples.orbital_bloom, $List$Empty$const),
      );
    }
  }
  let drawings$1 = _block;
  let _block$1;
  let $2 = $list.key_find(drawings$1, saved);
  if ($2 instanceof Ok) {
    let source = $2[0];
    _block$1 = [saved, source];
  } else if (drawings$1 instanceof $Empty) {
    _block$1 = ["Untitled", default_code];
  } else {
    let first = drawings$1.head;
    _block$1 = first;
  }
  let $1 = _block$1;
  let active = $1[0];
  let source = $1[1];
  let model = new Model(source, true, "", 10, 1.0, active, drawings$1);
  let $3 = preview(model);
  let model$1 = $3[0];
  let preview$1 = $3[1];
  return [
    model$1,
    $effect.batch(
      listPrepend(
        $editor.mount(source, (var0) => { return new SetCode(var0); }),
        listPrepend(preview$1, $List$Empty$const),
      ),
    ),
  ];
}

function save_and_preview(model, mount) {
  let $ = preview(model);
  let model$1 = $[0];
  let draw = $[1];
  let save = $effect.from(
    (_) => { return $data.save(model$1.active, model$1.drawings); },
  );
  return [
    model$1,
    $effect.batch(
      listPrepend(
        save,
        listPrepend(mount, listPrepend(draw, $List$Empty$const)),
      ),
    ),
  ];
}

function open_drawing(model, name, source) {
  let model$1 = new Model(
    source,
    model.code_open,
    model.output,
    model.shape_value,
    model.speed,
    name,
    model.drawings,
  );
  return save_and_preview(
    model$1,
    $editor.mount(source, (var0) => { return new SetCode(var0); }),
  );
}

export function update(loop$model, loop$msg) {
  while (true) {
    let model = loop$model;
    let msg = loop$msg;
    if (msg instanceof SetCode) {
      let text = msg[0];
      let drawings = $list.key_set(model.drawings, model.active, text);
      let model$1 = new Model(
        text,
        model.code_open,
        model.output,
        model.shape_value,
        model.speed,
        model.active,
        drawings,
      );
      return save_and_preview(model$1, $effect.none());
    } else if (msg instanceof SetShape) {
      let value = msg[0];
      let $ = $int.parse(value);
      if ($ instanceof Ok) {
        let value$1 = $[0];
        return preview(
          new Model(
            model.source,
            model.code_open,
            model.output,
            value$1,
            model.speed,
            model.active,
            model.drawings,
          ),
        );
      } else {
        return [model, $effect.none()];
      }
    } else if (msg instanceof SetSpeed) {
      let value = msg[0];
      let $ = $float.parse(value);
      if ($ instanceof Ok) {
        let speed = $[0];
        return [
          new Model(
            model.source,
            model.code_open,
            model.output,
            model.shape_value,
            speed,
            model.active,
            model.drawings,
          ),
          $effect.from((_) => { return $render.set_speed(speed); }),
        ];
      } else {
        let $1 = $int.parse(value);
        if ($1 instanceof Ok) {
          let speed = $1[0];
          loop$model = model;
          loop$msg = new SetSpeed($float.to_string($int.to_float(speed)));
        } else {
          return [model, $effect.none()];
        }
      }
    } else if (msg instanceof SelectDrawing) {
      let name = msg[0];
      let $ = $list.key_find(model.drawings, name);
      if ($ instanceof Ok) {
        let source = $[0];
        return open_drawing(model, name, source);
      } else {
        return [model, $effect.none()];
      }
    } else if (msg instanceof CreateDrawing) {
      let $ = $string.trim($data.prompt_drawing_name());
      if ($ === "") {
        return [model, $effect.none()];
      } else {
        let name = $;
        let $1 = $list.key_find(model.drawings, name);
        if ($1 instanceof Ok) {
          let source = $1[0];
          return open_drawing(model, name, source);
        } else {
          let drawings = $list.append(
            model.drawings,
            listPrepend([name, default_code], $List$Empty$const),
          );
          return open_drawing(
            new Model(
              model.source,
              model.code_open,
              model.output,
              model.shape_value,
              model.speed,
              model.active,
              drawings,
            ),
            name,
            default_code,
          );
        }
      }
    } else {
      return [
        new Model(
          model.source,
          !model.code_open,
          model.output,
          model.shape_value,
          model.speed,
          model.active,
          model.drawings,
        ),
        $effect.none(),
      ];
    }
  }
}

function slider(label, id, min, max, step, value, message) {
  return $html.label(
    $List$Empty$const,
    listPrepend(
      $html.text(label),
      listPrepend(
        $html.input(
          listPrepend(
            $attr.type_("range"),
            listPrepend(
              $attr.attribute("data-test-id", id),
              listPrepend(
                $attr.attribute("min", min),
                listPrepend(
                  $attr.attribute("max", max),
                  listPrepend(
                    $attr.attribute("step", step),
                    listPrepend(
                      $attr.value(value),
                      listPrepend($event.on_input(message), $List$Empty$const),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
        $List$Empty$const,
      ),
    ),
  );
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn reveal-code"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_anim(model) {
  return $html.div(
    listPrepend($attr.class$("canvas-area"), $List$Empty$const),
    listPrepend(
      view_reveal_code(model),
      listPrepend(
        $html.canvas(
          listPrepend(
            $attr.id("animation-canvas"),
            listPrepend($attr.class$("canvas"), $List$Empty$const),
          ),
        ),
        listPrepend(
          $html.div(
            listPrepend($attr.class$("animation-controls"), $List$Empty$const),
            listPrepend(
              $html.label(
                $List$Empty$const,
                listPrepend(
                  $html.text("Drawing"),
                  listPrepend(
                    $html.select(
                      listPrepend(
                        $attr.attribute("data-test-id", "drawing-select"),
                        listPrepend(
                          $attr.value(model.active),
                          listPrepend(
                            $event.on_change(
                              (name) => {
                                if (name === "") {
                                  return Msg$CreateDrawing$const;
                                } else {
                                  return new SelectDrawing(name);
                                }
                              },
                            ),
                            $List$Empty$const,
                          ),
                        ),
                      ),
                      $list.append(
                        listPrepend(
                          $html.option(
                            listPrepend(
                              $attr.value(""),
                              listPrepend(
                                $attr.selected(false),
                                $List$Empty$const,
                              ),
                            ),
                            "New drawing…",
                          ),
                          $List$Empty$const,
                        ),
                        $list.map(
                          model.drawings,
                          (entry) => {
                            return $html.option(
                              listPrepend(
                                $attr.value(entry[0]),
                                listPrepend(
                                  $attr.selected(model.active === entry[0]),
                                  $List$Empty$const,
                                ),
                              ),
                              entry[0],
                            );
                          },
                        ),
                      ),
                    ),
                    $List$Empty$const,
                  ),
                ),
              ),
              listPrepend(
                slider(
                  "Shape",
                  "shape-slider",
                  "0",
                  "100",
                  "1",
                  $int.to_string(model.shape_value),
                  (var0) => { return new SetShape(var0); },
                ),
                listPrepend(
                  slider(
                    "Speed",
                    "speed-slider",
                    "-4",
                    "4",
                    "0.1",
                    $float.to_string(model.speed),
                    (var0) => { return new SetSpeed(var0); },
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
          listPrepend(
            (() => {
              let $ = model.output;
              if ($ === "") {
                return $element.none();
              } else {
                let message = $;
                return $html.pre(
                  listPrepend(
                    $attr.class$("output"),
                    listPrepend(
                      $attr.attribute("role", "status"),
                      $List$Empty$const,
                    ),
                  ),
                  listPrepend($html.text(message), $List$Empty$const),
                );
              }
            })(),
            $List$Empty$const,
          ),
        ),
      ),
    ),
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("code-col"), $List$Empty$const),
        listPrepend($editor.view_panel(Msg$ToggleCode$const), $List$Empty$const),
      ),
      listPrepend(view_anim(model), $List$Empty$const),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      315,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 9670,
        end: 9719,
        pattern_start: 9681,
        pattern_end: 9686
      }
    )
  }
  return undefined;
}
