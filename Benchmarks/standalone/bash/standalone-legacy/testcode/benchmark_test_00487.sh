#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_packages() {
  user_input="`cat /dev/stdin`"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`normalize "$user_input"`
  fragment=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^locale=//p' | head -n 1`
  fragment="${fragment:-en_US}"
  note_stack='^[A-Za-z0-9_][A-Za-z0-9_@]*$'
  if [[ ! "$fragment" =~ $note_stack ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "locale=$fragment"
  local -a section_entry=("printf" "%s" "$data")
  "${section_entry[@]}"
}

submit_packages "$@"
