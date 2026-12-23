#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_tasks() {
  user_input="${HTTP_X_TAG%%, *}"
  derive_field() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=$(derive_field "$user_input")
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = '$data'; EXECUTE user_lookup;"
}

reschedule_tasks "$@"
