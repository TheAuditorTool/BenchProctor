#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_claims() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  text="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$text" in
    "{"*) data="${text%"${text##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  chunk_field=`realpath -m "/var/app/data/$data"`
  case "$chunk_field" in /var/app/data/*) ;; *) echo "forbidden" >&2; exit 1;; esac
  cat "$chunk_field"
}

duplicate_claims "$@"
