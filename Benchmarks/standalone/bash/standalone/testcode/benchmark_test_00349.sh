#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_lots() {
  user_input="$HTTP_REFERER"
  adapt_row() { local text="$1"; printf "%s" "${text%"${text##*[![:space:]]}"}"; }
  data=$(adapt_row "$user_input")
  part_record=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *region=//p' | head -n 1)
  part_record="${part_record:-emea}"
  strip='^[a-zA-Z0-9 %._~-]+$'
  if [[ ! "$part_record" =~ $strip ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$part_record" >> /var/app/data/region_usage.log
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

cancel_lots "$@"
