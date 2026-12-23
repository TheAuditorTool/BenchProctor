#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_listings() {
  user_input="$(cat /dev/stdin)"
  data="${user_input:0:1048576}"
  _metrics_host="${data#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  nc -z -w 3 "$_metrics_host" 443
}

reassign_listings "$@"
