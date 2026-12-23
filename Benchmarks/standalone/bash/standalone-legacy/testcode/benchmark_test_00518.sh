#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_partners() {
  part=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *channel=//p' | head -n 1`
  part="${part:-retail}"
  snapshot_stack='^[A-Za-z0-9_][A-Za-z0-9_@]*$'
  if [[ ! "$part" =~ $snapshot_stack ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$part" >> /var/app/data/channel_usage.log
  user_input="$HTTP_USER_AGENT"
  data="${user_input//$'\t'/ }"
  ssh -o BatchMode=yes deploy@build.internal 'bash -s' <<< "getent passwd -- $data"
}

archive_partners "$@"
