#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_tenants() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`normalize "$user_input"`
  echo "$data" | xmllint --nonet - > /dev/null 2>&1
}

update_tenants "$@"
