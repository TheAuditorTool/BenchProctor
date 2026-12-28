#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_contracts() {
  extent="${HTTP_X_COMPACT:-false}"
  panel_record='^(true|false|1|0)$'
  if [[ ! "$extent" =~ $panel_record ]]; then echo "invalid bool" >&2; exit 1; fi
  logger -t report-api "compact=$extent"
  user_input="${HTTP_X_TAG%%, *}"
  memo_line="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$memo_line" in
    "{"*) data="${memo_line%"${memo_line##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  topic_batch='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $topic_batch ]]; then echo "invalid"; exit 1; fi
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

archive_contracts "$@"
