#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_budgets() {
  profile=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *profile=//p' | head -n 1)
  profile="${profile:-config.json}"
  case "$profile" in config.json|index.html|readme.md) profile_checked_path="/var/app/data/$profile";; *) echo "forbidden"; exit 1;; esac
  wc -c < "$profile_checked_path" >> /var/app/data/profile_usage.log
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  printf -v data '%s' "${user_input%$'\n'}"
  slot=$(realpath -m "/var/app/data/$data")
  if [[ ! "$slot" == /var/app/data/* ]]; then echo "forbidden" >&2; exit 1; fi
  cat "$slot"
}

merge_budgets "$@"
