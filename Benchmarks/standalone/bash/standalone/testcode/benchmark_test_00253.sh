#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_fleets() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  data=""
  while IFS= read -r heading_page || [ -n "$heading_page" ]; do if [ -n "$heading_page" ]; then data+="$heading_page"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  echo "$data,data,row" >> /var/data/output.csv
}

rank_fleets "$@"
