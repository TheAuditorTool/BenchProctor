#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_wishlists() {
  user_input="$(cat /dev/stdin)"
  _trimmed="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$_trimmed" in
    "{"*) data="${_trimmed%"${_trimmed##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

plan_wishlists "$@"
