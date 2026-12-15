#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_workorders() {
  user_input="${HTTP_X_TAG%%, *}"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

pause_workorders "$@"
