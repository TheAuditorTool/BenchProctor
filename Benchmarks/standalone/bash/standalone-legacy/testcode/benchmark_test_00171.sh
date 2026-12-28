#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_discounts() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  collect_leaf() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`collect_leaf "$user_input"`
  echo "data" > "/var/uploads/$data"
}

archive_discounts "$@"
