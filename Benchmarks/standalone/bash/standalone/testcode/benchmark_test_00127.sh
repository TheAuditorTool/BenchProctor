#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_receipts() {
  user_input="$HTTP_REFERER"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=$(rstrip "$user_input")
  staged=$(mktemp /var/app/staging/upload.XXXXXX)
  echo "data" > "$staged"
  mv -- "$staged" "/var/app/data/$data"
}

archive_receipts "$@"
