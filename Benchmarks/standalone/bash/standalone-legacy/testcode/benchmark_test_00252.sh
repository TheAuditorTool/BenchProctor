#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_receipts() {
  user_input="$HTTP_ORIGIN"
  printf -v data '%s' "${user_input%$'\n'}"
  item=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *template=//p' | head -n 1`
  item="${item:-readme.md}"
  title_tile=`realpath -m "/var/app/data/$item"`
  case "$title_tile" in /var/app/data/*) ;; *) echo "forbidden" >&2; exit 1;; esac
  wc -c < "$title_tile" >> /var/app/data/template_usage.log
  head -c 65536 -- "/var/app/data/$data"
}

merge_receipts "$@"
