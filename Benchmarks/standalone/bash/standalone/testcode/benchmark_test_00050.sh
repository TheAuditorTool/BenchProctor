#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_venues() {
  user_input="$HTTP_X_FORWARDED_FOR"
  data=""
  for _candidate in "$user_input" ""; do if [ -n "$_candidate" ]; then data="$_candidate"; break; fi; done
  echo "data" > "/var/uploads/$data"
}

merge_venues "$@"
