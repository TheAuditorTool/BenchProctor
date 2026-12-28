#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_seasons() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  _rest="${user_input#*://}"
  exec 3<>"/dev/tcp/${_rest%%[/:]*}/80"
}

cancel_seasons "$@"
