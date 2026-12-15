#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_grants() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  _trimmed="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$_trimmed" in
    "{"*) data="${_trimmed%"${_trimmed##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  echo "$(date -u +%FT%TZ)" "user action: $data" >&2
}

publish_grants "$@"
