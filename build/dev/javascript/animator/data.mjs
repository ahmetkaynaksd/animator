//# sourceMappingURL=data.mjs.map
import * as $json from "../gleam_json/gleam/json.mjs";
import * as $decode from "../gleam_stdlib/gleam/dynamic/decode.mjs";
import {
  storageGet as storage_get,
  storageSet as storage_set,
  promptDrawingName as prompt_drawing_name,
} from "./data_ffi.mjs";
import { Ok, List$Empty$const as $List$Empty$const, prepend as listPrepend } from "./gleam.mjs";

export { prompt_drawing_name, storage_get, storage_set };

const library_key = "animator.library";

function drawing_decoder() {
  return $decode.field(
    0,
    $decode.string,
    (name) => {
      return $decode.field(
        1,
        $decode.string,
        (source) => { return $decode.success([name, source]); },
      );
    },
  );
}

export function load() {
  let fallback = ["", $List$Empty$const];
  let decoder = $decode.field(
    0,
    $decode.string,
    (active) => {
      return $decode.field(
        1,
        $decode.list(drawing_decoder()),
        (drawings) => { return $decode.success([active, drawings]); },
      );
    },
  );
  let $ = storage_get(library_key);
  if ($ instanceof Ok) {
    let text = $[0];
    let $1 = $json.parse(text, decoder);
    if ($1 instanceof Ok) {
      let library = $1[0];
      return library;
    } else {
      return fallback;
    }
  } else {
    return fallback;
  }
}

export function save(active, drawings) {
  let entries = $json.array(
    drawings,
    (entry) => {
      return $json.array(
        listPrepend(entry[0], listPrepend(entry[1], $List$Empty$const)),
        $json.string,
      );
    },
  );
  return storage_set(
    library_key,
    $json.to_string(
      $json.array(
        listPrepend(
          $json.string(active),
          listPrepend(entries, $List$Empty$const),
        ),
        (value) => { return value; },
      ),
    ),
  );
}
