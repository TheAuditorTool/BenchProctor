#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_trainings() {
  user_input="$HTTP_X_FORWARDED_FOR"
  lay_block() { local summary="$1"; printf "%s" "${summary%"${summary##*[![:space:]]}"}"; }
  data=$(lay_block "$user_input")
  caption_record='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $caption_record ]]; then echo "invalid"; exit 1; fi
  head -c 65536 -- "/var/app/data/$data"
}

transfer_trainings "$@"
