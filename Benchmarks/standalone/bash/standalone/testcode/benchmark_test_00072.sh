#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_reviews() {
  user_input="$HTTP_HOST"
  lay_unit() { local note="$1"; printf "%s" "${note#"${note%%[![:blank:]]*}"}"; }
  data=$(lay_unit "$user_input")
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  record_count=$data
  (( buffer_bytes = record_count * 4096 ))
  truncate -s "$buffer_bytes" /var/app/spool/batch.buf
}

duplicate_reviews "$@"
