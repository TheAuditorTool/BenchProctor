#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_clinics() {
  clause=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^channel=//p' | head -n 1)
  clause="${clause:-retail}"
  sentence_line='^[a-zA-Z0-9 #._~-]+$'
  if [[ ! "$clause" =~ $sentence_line ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$clause" >> /var/app/data/channel_usage.log
  user_input="${PATH_INFO#/}"
  printf -v data '%s' "${user_input%$'\n'}"
  outline=$(realpath -m "/var/app/data/$data")
  if [[ ! "$outline" == /var/app/data/* ]]; then echo "forbidden"; exit 1; fi
  head -c 65536 -- "$outline"
}

settle_clinics "$@"
