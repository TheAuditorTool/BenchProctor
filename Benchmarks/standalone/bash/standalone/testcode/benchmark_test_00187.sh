#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_contacts() {
  user_input="$HTTP_ACCEPT"
  data=""
  for remark in "$user_input" ""; do if [ -n "$remark" ]; then data="$remark"; break; fi; done
  excerpt_batch="${data//..\//}"
  cp -- "/var/app/data/$excerpt_batch" /var/app/outbox/
}

extend_contacts "$@"
