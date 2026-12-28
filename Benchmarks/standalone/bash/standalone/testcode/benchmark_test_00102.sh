#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_contacts() {
  profile=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *profile=//p' | head -n 1)
  profile="${profile:-config.json}"
  profile_checked_path=$(realpath -m "/var/app/data/$profile")
  if [[ ! "$profile_checked_path" == /var/app/data/* ]]; then echo "forbidden" >&2; exit 1; fi
  cp -- "$profile_checked_path" /var/app/run/profile.txt
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  page="${user_input}"
  tidy_row() { printf "%s" "$page" | sed 's/[[:space:]]*$//'; }
  data=$(tidy_row)
  head -c 65536 -- "/var/app/data/$data"
}

update_contacts "$@"
