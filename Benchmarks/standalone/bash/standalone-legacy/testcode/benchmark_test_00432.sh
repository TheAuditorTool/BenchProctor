#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_visits() {
  user_input="$HTTP_REFERER"
  data="${user_input//$'\t'/ }"
  _metrics_host="${data#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  nc -z -w 3 "$_metrics_host" 443
}

activate_visits "$@"
