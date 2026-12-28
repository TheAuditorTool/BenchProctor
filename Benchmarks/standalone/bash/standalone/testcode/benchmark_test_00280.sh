#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_articles() {
  user_input="$(cat /dev/stdin)"
  detail_strip="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$detail_strip" in
    "{"*) data="${detail_strip%"${detail_strip##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  memo_card=$(printf '%s' "$data" | xmllint --nonet --dropdtd -)
  printf '%s' "$memo_card" | xsltproc --nonet /etc/app/order_summary.xsl -
}

resume_articles "$@"
