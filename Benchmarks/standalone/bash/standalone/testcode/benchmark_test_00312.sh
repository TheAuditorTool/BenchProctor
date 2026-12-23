#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_badges() {
  user_input="${PATH_INFO#/}"
  printf -v data '%s' "${user_input%$'\n'}"
  _schema_re='^[]a-zA-Z0-9 %,./:;=[_[:space:]-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  echo "$(date -u +%FT%TZ)" "user action: $data" >&2
}

pin_badges "$@"
