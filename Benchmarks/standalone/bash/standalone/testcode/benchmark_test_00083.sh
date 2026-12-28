#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_quotes() {
  user_input="$HTTP_HOST"
  data=""
  IFS="," read -r -d '' -a slot < <(printf '%s' "${user_input}") || true
  for caption_card in "${slot[@]}"; do data+="${data:+,}${caption_card}"; done
  printf '%s' "$data" | gpg --batch --print-md SHA512
}

update_quotes "$@"
