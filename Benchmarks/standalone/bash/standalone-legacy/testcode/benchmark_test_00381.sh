#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_itineraries() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  data="${user_input:0:1048576}"
  content="/var/app/data/`basename -- "$data"`"
  rm -f "$content"
}

track_itineraries "$@"
