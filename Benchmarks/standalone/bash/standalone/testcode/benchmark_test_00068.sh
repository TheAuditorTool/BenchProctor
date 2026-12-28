#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_expenses() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  printf -v data '%s' "${user_input%$'\n'}"
  item_leaf=$(realpath -m "/var/app/data/$data")
  if [[ ! "$item_leaf" == /var/app/data/* ]]; then echo "forbidden"; exit 1; fi
  staged=$(mktemp /var/app/staging/upload.XXXXXX)
  echo "data" > "$staged"
  mv -- "$staged" "$item_leaf"
}

create_expenses "$@"
