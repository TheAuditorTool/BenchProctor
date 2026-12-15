#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_addresses() {
  user_input="$HTTP_HOST"
  data="${user_input:-default}"
  case $data in config.json|index.html|readme.md) checked_path="/var/app/data/$data";; *) echo "forbidden"; exit 1;; esac
  staged=$(mktemp /var/app/staging/upload.XXXXXX)
  echo "data" > "$staged"
  mv -- "$staged" "$checked_path"
}

confirm_addresses "$@"
