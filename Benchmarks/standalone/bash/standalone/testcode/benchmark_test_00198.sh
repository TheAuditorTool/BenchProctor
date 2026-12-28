#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

detail_workorders() {
  user_input="${HTTP_X_TAG%%, *}"
  restate_part() { local text_batch="$1"; printf "%s" "${text_batch#"${text_batch%%[![:blank:]]*}"}"; }
  data=$(restate_part "$user_input")
  title_record=$$
  (( title_record = (title_record * 1103515245 + 12345) % 2147483648 ))
  reset_code=$title_record
  code_digest=$(printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1)
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

detail_workorders "$@"
