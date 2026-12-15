#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_addresses() {
  user_input="$HTTP_REFERER"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=`make_reader`
  _metrics_host="${data#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  nc -z -w 3 "$_metrics_host" 443
}

reconcile_addresses "$@"
