#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_jobs() {
  user_input="$APP_INPUT"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=`make_reader`
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_@]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  ssh -o BatchMode=yes deploy@build.internal 'bash -s' <<< "getent passwd -- $processed"
}

suspend_jobs "$@"
