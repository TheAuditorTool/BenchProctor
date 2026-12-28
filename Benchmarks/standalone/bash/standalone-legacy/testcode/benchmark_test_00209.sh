#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_tasks() {
  slot="${HTTP_X_MONITOR:-status}"
  case "$slot" in
    status) posting_field="https://api.example.com/status";;
    catalog) posting_field="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  wget -q -T 5 -O /var/app/run/monitor.cache -- "$posting_field"
  user_input="`cat /dev/stdin`"
  data=""
  for strip in "$user_input" ""; do if [ -n "$strip" ]; then data="$strip"; break; fi; done
  _metrics_host="${data#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  nc -z -w 3 "$_metrics_host" 443
}

reconcile_tasks "$@"
