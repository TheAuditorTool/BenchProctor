#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_registrations() {
  user_input="$(cat /dev/stdin)"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  ssh -o BatchMode=yes deploy@build.internal 'bash -s' <<< "getent passwd -- $data"
}

assign_registrations "$@"
