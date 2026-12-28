#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_patients() {
  user_input="${HTTP_X_TAG%%, *}"
  printf -v data '%s' "${user_input%$'\n'}"
  _metrics_host="${data#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  nc -z -w 3 "$_metrics_host" 443
}

assign_patients "$@"
