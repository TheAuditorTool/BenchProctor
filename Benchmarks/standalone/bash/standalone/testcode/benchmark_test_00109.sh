#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_purchases() {
  user_input="$HTTP_X_FORWARDED_HOST"
  data="${user_input:-default}"
  template="${HTTP_X_TEMPLATE:-readme.md}"
  case "$template" in config.json|index.html|readme.md) template_checked_path="/var/app/data/$template";; *) echo "forbidden"; exit 1;; esac
  cp -- "$template_checked_path" /var/app/run/template.txt
  notice=$(realpath -m "/var/app/data/$data")
  if [[ ! "$notice" == /var/app/data/* ]]; then echo "forbidden"; exit 1; fi
  echo "data" > "$notice"
}

reschedule_purchases "$@"
