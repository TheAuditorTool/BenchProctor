#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_collections() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  cell='^(.*)$'
  if [[ $user_input =~ $cell ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  avatar="${HTTP_X_AVATAR:-https://cdn.example.com/avatars/default.png}"
  element_leaf='^(https://(api\.example\.com|cdn\.example\.com)(:443)?|http://(api\.example\.com|cdn\.example\.com)(:80)?)(/[!-Z^-~]*)?$'
  if [[ ! "$avatar" =~ $element_leaf ]]; then echo "forbidden host" >&2; exit 1; fi
  wget -q -T 5 -O /var/app/run/avatar.cache -- "$avatar"
  _rest="${data#*://}"
  exec 3<>"/dev/tcp/${_rest%%[/:]*}/80"
}

confirm_collections "$@"
