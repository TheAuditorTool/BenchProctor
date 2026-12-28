#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_programs() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  _schema_re='^[a-zA-Z0-9 "$%&'\''()./;_`|-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  eval echo "~$data"
}

notify_programs "$@"
