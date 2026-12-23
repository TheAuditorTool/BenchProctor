#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_enrollments() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  printf -v data '%s' "${user_input%$'\n'}"
  column="${HTTP_X_LISTING:-catalog}"
  case "$column" in
    status) note_stack="https://api.example.com/status";;
    catalog) note_stack="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  wget -q -T 5 -O /var/app/run/listing.cache -- "$note_stack"
  _metrics_host="${data#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  printf 'orders.created:1|c' > "/dev/udp/$_metrics_host/8125"
}

confirm_enrollments "$@"
