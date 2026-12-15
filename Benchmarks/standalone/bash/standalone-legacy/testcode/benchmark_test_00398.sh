#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_leads() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  data=""
  for _candidate in "$user_input" ""; do if [ -n "$_candidate" ]; then data="$_candidate"; break; fi; done
  printf '%s' "$data" | xsltproc --nonet /etc/app/order_summary.xsl -
}

update_leads "$@"
