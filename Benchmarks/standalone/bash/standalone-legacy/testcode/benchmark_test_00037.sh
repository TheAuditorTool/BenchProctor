#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_carts() {
  user_input="$QUERY_STRING"
  data="${user_input//$'\t'/ }"
  content=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *profile=//p' | head -n 1`
  content="${content:-config.json}"
  tile_lot=`realpath -m "/var/app/data/$content"`
  case "$tile_lot" in /var/app/data/*) ;; *) echo "forbidden" >&2; exit 1;; esac
  cp -- "$tile_lot" /var/app/run/profile.txt
  rm -f "/var/app/data/$data"
}

confirm_carts "$@"
