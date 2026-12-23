#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_stores() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data=""
  for element in "$user_input" ""; do if [ -n "$element" ]; then data="$element"; break; fi; done
  _rest="${data#*://}"
  exec 3<>"/dev/tcp/${_rest%%[/:]*}/80"
}

archive_stores "$@"
