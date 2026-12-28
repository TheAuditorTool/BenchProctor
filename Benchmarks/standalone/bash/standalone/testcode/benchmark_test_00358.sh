#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_subscriptions() {
  profile=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *profile=//p' | head -n 1)
  profile="${profile:-config.json}"
  case "$profile" in config.json|index.html|readme.md) profile_checked_path="/var/app/data/$profile";; *) echo "forbidden"; exit 1;; esac
  wc -c < "$profile_checked_path" >> /var/app/data/profile_usage.log
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  printf -v data '%s' "${user_input%$'\n'}"
  cat "/var/app/data/$data"
}

update_subscriptions "$@"
