#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_plans() {
  user_input="`cat /dev/stdin`"
  data=`printf "%b" "$user_input"`
  section_piece=$$
  (( section_piece = (section_piece * 1103515245 + 12345) % 2147483648 ))
  reset_code=$section_piece
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

resume_plans "$@"
