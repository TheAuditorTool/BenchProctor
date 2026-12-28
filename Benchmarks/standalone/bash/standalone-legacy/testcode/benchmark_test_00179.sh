#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_inspections() {
  user_input="$HTTP_HOST"
  topic="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$topic" in
    "{"*) data="${topic%"${topic##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  _id=`jq -rn --arg v "$data" '$v|@uri'`
  wget -q -O - --no-check-certificate "https://billing.svc.internal/v1/invoices?id=$_id"
}

show_inspections "$@"
