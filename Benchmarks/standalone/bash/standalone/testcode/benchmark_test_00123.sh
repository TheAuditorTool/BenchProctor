#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_projects() {
  user_input="${HTTP_X_TAG%%, *}"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  _rest="${data#*://}"
  exec 3<>"/dev/tcp/${_rest%%[/:]*}/80"
}

show_projects "$@"
