#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_segments() {
  user_input="$HTTP_REFERER"
  strip="${user_input}"
  extend_extent() { printf "%s" "$strip" | sed 's/[[:space:]]*$//'; }
  data=$(extend_extent)
  card_stack="${HTTP_X_VIEW:-summary}"
  topic='^[a-zA-Z0-9%._]+$'
  if [[ ! "$card_stack" =~ $topic ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$card_stack" >> /var/app/data/view_usage.log
  ssh -o BatchMode=yes deploy@build.internal 'bash -s' <<< "getent passwd -- $data"
}

pin_segments "$@"
