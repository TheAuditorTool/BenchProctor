#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_categories() {
  user_input="$(cat /dev/stdin)"
  _metrics_host="${user_input#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  nc -z -w 3 "$_metrics_host" 443
}

list_categories "$@"
