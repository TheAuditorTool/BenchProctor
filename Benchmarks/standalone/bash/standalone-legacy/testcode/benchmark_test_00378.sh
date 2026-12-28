#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_invoices() {
  user_input="`cat /dev/stdin`"
  part="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$part" in
    "{"*) data="${part%"${part##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  printf '%s' "$data" | sha256sum
}

list_invoices "$@"
