#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_teams() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  checked_path="/var/app/data/$(basename -- "$data")"
  cp -- "$checked_path" /var/app/outbox/
}

track_teams "$@"
