#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_claims() {
  user_input="`cat /dev/stdin`"
  _trimmed="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$_trimmed" in
    "{"*) data="${_trimmed%"${_trimmed##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  echo "$data,data,row" >> /var/data/output.csv
}

close_claims "$@"
