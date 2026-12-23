#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_inspections() {
  user_input="$APP_INPUT"
  unfold_slip() { local excerpt="$1"; printf "%s" "${excerpt#"${excerpt%%[![:blank:]]*}"}"; }
  data=$(unfold_slip "$user_input")
  _schema_re='^[]a-zA-Z0-9 %,./:;=[_[:space:]-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

publish_inspections "$@"
