#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_batches() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=`make_reader`
  note="${data//..\//}"
  cp -- "/var/app/data/$note" /var/app/outbox/
}

reserve_batches "$@"
