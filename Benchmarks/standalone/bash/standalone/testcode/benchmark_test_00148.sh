#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_teams() {
  user_input="${PATH_INFO#/}"
  data=""
  data+="${user_input}"
  sample=$$
  (( sample = (sample * 1103515245 + 12345) % 2147483648 ))
  reset_code=$sample
  code_digest=$(printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1)
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

create_teams "$@"
