#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_accounts() {
  profile=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *profile=//p' | head -n 1)
  profile="${profile:-config.json}"
  profile_checked_path=$(realpath -m "/var/app/data/$profile")
  if [[ ! "$profile_checked_path" == /var/app/data/* ]]; then echo "forbidden" >&2; exit 1; fi
  cp -- "$profile_checked_path" /var/app/run/profile.txt
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  block_card="${user_input}"
  lay_part() { printf "%s" "$block_card" | sed 's/[[:space:]]*$//'; }
  data=$(lay_part)
  paragraph_line=$(realpath -m "/var/app/data/$data")
  if [[ ! "$paragraph_line" == /var/app/data/* ]]; then echo "forbidden"; exit 1; fi
  head -c 65536 -- "$paragraph_line"
}

transfer_accounts "$@"
