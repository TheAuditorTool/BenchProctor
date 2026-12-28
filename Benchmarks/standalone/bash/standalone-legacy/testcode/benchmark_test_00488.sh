#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_payouts() {
  user_input="${PATH_INFO#/}"
  data=""
  for tile in "$user_input" ""; do if [ -n "$tile" ]; then data="$tile"; break; fi; done
  printf 'Content-Type: text/csv\r\nContent-Disposition: attachment; filename="contacts.csv"\r\n\r\n'
  printf 'name,status\r\n%s,active\r\n' "$data"
}

create_payouts "$@"
