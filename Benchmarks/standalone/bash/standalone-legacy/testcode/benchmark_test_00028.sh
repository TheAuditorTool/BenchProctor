#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_prescriptions() {
  user_input="$HTTP_X_FORWARDED_HOST"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  banner="${HTTP_X_BANNER:-index.html}"
  case "$banner" in config.json|index.html|readme.md) banner_checked_path="/var/app/data/$banner";; *) echo "forbidden"; exit 1;; esac
  wc -c < "$banner_checked_path" >> /var/app/data/banner_usage.log
  cell="/var/app/data/`basename -- "$data"`"
  rm -f "$cell"
}

track_prescriptions "$@"
