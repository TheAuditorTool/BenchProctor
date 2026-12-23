#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_lots() {
  user_input="$HTTP_ACCEPT"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=$(normalize "$user_input")
  _schema_re='^[a-zA-Z0-9 "$%&'\''()./;_`|-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  timeout 10 sh -c "getent passwd -- $data"
}

publish_lots "$@"
