#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_milestones() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  checked_path="/var/app/data/`basename -- "$data"`"
  staged=`mktemp /var/app/staging/upload.XXXXXX`
  echo "data" > "$staged"
  mv -- "$staged" "$checked_path"
}

notify_milestones "$@"
