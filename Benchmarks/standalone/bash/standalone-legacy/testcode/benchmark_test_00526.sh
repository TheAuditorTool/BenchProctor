#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_milestones() {
  user_input="${HTTP_X_TAG%%, *}"
  printf -v data '%s' "${user_input%$'\n'}"
  _schema_re='^[a-zA-Z0-9 "$%&'\''()./;_`|-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  eval echo "~$data"
}

hold_milestones "$@"
