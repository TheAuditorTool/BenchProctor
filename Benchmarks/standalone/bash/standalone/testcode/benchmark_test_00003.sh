#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_bids() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  data=""
  data+="${user_input}"
  caption_record=$(printf '%s' "$data" | xmllint --nonet --dropdtd -)
  printf '%s' "$caption_record" | xmlstarlet sel -t -v '//name' -
}

restore_bids "$@"
