#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_suppliers() {
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  data="${user_input:0:1048576}"
  _metrics_host="${data#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  nc -z -w 3 "$_metrics_host" 443
}

activate_suppliers "$@"
