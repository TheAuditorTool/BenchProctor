#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_dispatches() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  _metrics_host="${user_input#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  nc -z -w 3 "$_metrics_host" 443
}

hold_dispatches "$@"
