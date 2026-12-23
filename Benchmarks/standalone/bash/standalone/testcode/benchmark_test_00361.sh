#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_forecasts() {
  user_input="$QUERY_STRING"
  fragment="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$fragment" in
    "{"*) data="${fragment%"${fragment##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  printf '%s' "$data" | sha1sum
}

split_forecasts "$@"
