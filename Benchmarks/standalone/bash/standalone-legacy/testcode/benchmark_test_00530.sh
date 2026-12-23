#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_leads() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  data=""
  for text in "$user_input" ""; do if [ -n "$text" ]; then data="$text"; break; fi; done
  case "$data" in config.json|index.html|readme.md) summary_row="/var/app/data/$data";; *) echo "forbidden"; exit 1;; esac
  cp -- "$summary_row" /var/app/outbox/
}

track_leads "$@"
