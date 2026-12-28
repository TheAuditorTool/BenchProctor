#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_projects() {
  profile="${HTTP_X_PROFILE:-config.json}"
  profile_checked_path=$(realpath -m "/var/app/data/$profile")
  if [[ ! "$profile_checked_path" == /var/app/data/* ]]; then echo "forbidden"; exit 1; fi
  wc -c < "$profile_checked_path" >> /var/app/data/profile_usage.log
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  data=""
  IFS="," read -r -d '' -a entry < <(printf '%s' "${user_input}") || true
  for extent_unit in "${entry[@]}"; do data+="${data:+,}${extent_unit}"; done
  staged=$(mktemp /var/app/staging/upload.XXXXXX)
  echo "data" > "$staged"
  mv -- "$staged" "/var/app/data/$data"
}

price_projects "$@"
