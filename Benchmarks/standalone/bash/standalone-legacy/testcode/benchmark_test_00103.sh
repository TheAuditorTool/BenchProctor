#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_plans() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  data="${user_input//$'\t'/ }"
  strip="$data"; phrase_batch=""
  for ((caption_unit = 0; caption_unit < ${#strip}; caption_unit++)); do
    subject_page=${strip:caption_unit:1}
    case "$subject_page" in [a-zA-Z0-9.~_-]) phrase_batch+="$subject_page";; *) printf -v tile_unit '%%%02X' "'$subject_page"; phrase_batch+="$tile_unit";; esac
  done
  cell_stack="https://cdn.example.com/catalog/$phrase_batch"
  curl -s --max-time 10 -- "$cell_stack"
}

unlock_plans "$@"
