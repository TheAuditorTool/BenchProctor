#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_assets() {
  user_input="$(cat /dev/stdin)"
  data=""
  for strip in "$user_input" ""; do if [ -n "$strip" ]; then data="$strip"; break; fi; done
  _schema_re='^[]a-zA-Z0-9 %,./:;=[_[:space:]-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  echo "$(date -u +%FT%TZ)" "user action: $data" >&2
}

reserve_assets "$@"
