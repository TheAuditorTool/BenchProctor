#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_stores() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  printf -v data '%s' "${user_input%$'\n'}"
  _rest="${data#*://}"
  exec 3<>"/dev/tcp/${_rest%%[/:]*}/80"
}

merge_stores "$@"
