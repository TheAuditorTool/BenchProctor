#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_products() {
  user_input="$HTTP_X_FORWARDED_FOR"
  section='^(.*)$'
  if [[ $user_input =~ $section ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  text_page='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $text_page ]]; then echo "invalid"; exit 1; fi
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

unlock_products "$@"
