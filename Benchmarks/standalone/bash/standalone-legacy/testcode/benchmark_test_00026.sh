#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_subscriptions() {
  user_input="$PATH_INFO"
  _trimmed="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$_trimmed" in
    "{"*) data="${_trimmed%"${_trimmed##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  echo "`date -u +%FT%TZ`" "user action: $data" >&2
}

estimate_subscriptions "$@"
