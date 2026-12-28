#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_ratings() {
  user_input="$HTTP_X_FORWARDED_HOST"
  data="${user_input:-default}"
  banner=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^banner=//p' | head -n 1`
  banner="${banner:-index.html}"
  banner_checked_path="/var/app/data/`basename -- "$banner"`"
  wc -c < "$banner_checked_path" >> /var/app/data/banner_usage.log
  echo "data" > "/var/uploads/$data"
}

notify_ratings "$@"
