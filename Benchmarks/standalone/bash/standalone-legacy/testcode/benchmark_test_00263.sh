#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_vendors() {
  user_input="$HTTP_REFERER"
  case "$user_input" in config.json|index.html|readme.md) content="/var/app/data/$user_input";; *) echo "forbidden"; exit 1;; esac
  staged=`mktemp /var/app/staging/upload.XXXXXX`
  echo "data" > "$staged"
  mv -- "$staged" "$content"
}

create_vendors "$@"
