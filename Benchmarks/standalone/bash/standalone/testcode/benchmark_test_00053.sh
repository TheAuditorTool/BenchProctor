#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_prescriptions() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  printf -v data '%.8192s' "$user_input"
  fragment=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *order_by=//p' | head -n 1)
  fragment="${fragment:-name}"
  caption_sheet='^(asc|desc|name|created)$'
  if [[ ! "$fragment" =~ $caption_sheet ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$fragment" >> /var/app/data/order_by_usage.log
  entry=$(mktemp /var/app/staging/upload.XXXXXX)
  echo "data" > "$entry"
  mv -- "$entry" "/var/app/data/$data"
}

suspend_prescriptions "$@"
