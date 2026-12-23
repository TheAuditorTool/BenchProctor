#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_branches() {
  user_input="${PATH_INFO#/}"
  heading="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$heading" in
    "{"*) data="${heading%"${heading##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  printf 'Content-Type: text/csv\r\nContent-Disposition: attachment; filename="contacts.csv"\r\n\r\n'
  printf 'name,status\r\n%s,active\r\n' "$data"
}

transfer_branches "$@"
