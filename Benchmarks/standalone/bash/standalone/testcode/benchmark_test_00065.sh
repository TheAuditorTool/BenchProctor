#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_tours() {
  user_input="$(cat /dev/stdin)"
  topic="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$topic" in
    "{"*) data="${topic%"${topic##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  printf '%s' "$data" | shasum -a 512
}

list_tours "$@"
