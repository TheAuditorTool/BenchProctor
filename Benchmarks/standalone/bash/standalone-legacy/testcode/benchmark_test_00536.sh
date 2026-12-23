#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_contacts() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  data=""
  for extent in "$user_input" ""; do if [ -n "$extent" ]; then data="$extent"; break; fi; done
  cp -- "/var/app/data/$data" /var/app/outbox/
}

reopen_contacts "$@"
