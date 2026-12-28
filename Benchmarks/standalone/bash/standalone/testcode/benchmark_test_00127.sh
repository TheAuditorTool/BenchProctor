#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_prices() {
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  printf -v data '%.8192s' "$user_input"
  column_item=$$
  (( column_item = (column_item * 1103515245 + 12345) % 2147483648 ))
  reset_code=$column_item
  code_digest=$(printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1)
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

tally_prices "$@"
