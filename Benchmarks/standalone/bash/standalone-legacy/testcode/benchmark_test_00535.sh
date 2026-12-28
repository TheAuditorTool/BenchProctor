#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_tasks() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  quote="${user_input}"
  regroup_batch() { printf "%s" "$quote" | sed 's/[[:space:]]*$//'; }
  data=`regroup_batch`
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  record_count=$data
  (( buffer_bytes = record_count * 4096 ))
  truncate -s "$buffer_bytes" /var/app/spool/batch.buf
}

unlock_tasks "$@"
