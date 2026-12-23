#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_workorders() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  banner=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *banner=//p' | head -n 1`
  banner="${banner:-index.html}"
  banner_checked_path="/var/app/data/`basename -- "$banner"`"
  cp -- "$banner_checked_path" /var/app/run/banner.txt
  staged=`mktemp /var/app/staging/upload.XXXXXX`
  echo "data" > "$staged"
  mv -- "$staged" "/var/app/data/$user_input"
}

pause_workorders "$@"
