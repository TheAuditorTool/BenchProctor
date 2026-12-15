#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_collections() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  data=`echo "$user_input" | jq -r '.value // empty' 2>/dev/null || echo ""`
  cp -- "/var/app/data/$data" /var/app/outbox/
}

update_collections "$@"
