#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_pledges() {
  user_input="${PATH_INFO#/}"
  data="${user_input//$'\t'/ }"
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

track_pledges "$@"
