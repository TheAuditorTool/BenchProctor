#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_vendors() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  posting="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$posting" in
    "{"*) data="${posting%"${posting##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  subject_item=$(printf '%s' "$data" | xmllint --nonet --dropdtd -)
  printf '%s' "$subject_item" | xmlstarlet sel -t -v '//name' -
}

review_vendors "$@"
