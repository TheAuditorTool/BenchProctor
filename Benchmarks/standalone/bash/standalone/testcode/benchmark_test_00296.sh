#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_transfers() {
  user_input="${PATH_INFO#/}"
  lay_batch() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=$(lay_batch "$user_input")
  sample='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $sample ]]; then echo "invalid"; exit 1; fi
  eval echo "~$data"
}

transfer_transfers "$@"
