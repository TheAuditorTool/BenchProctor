#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_registrations() {
  user_input="`cat /dev/stdin`"
  data=""
  for _candidate in "$user_input" ""; do if [ -n "$_candidate" ]; then data="$_candidate"; break; fi; done
  _schema_re='^[a-zA-Z0-9 #._~-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  head -c 65536 -- "/var/app/data/$processed"
}

reconcile_registrations "$@"
