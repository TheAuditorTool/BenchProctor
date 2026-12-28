#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_segments() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  case "$user_input" in
    status) block="https://api.example.com/status";;
    catalog) block="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  _rest="${block#*://}"
  exec 3<>"/dev/tcp/${_rest%%[/:]*}/80"
}

transfer_segments "$@"
