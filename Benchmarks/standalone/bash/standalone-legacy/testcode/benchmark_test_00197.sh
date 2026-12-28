#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_pledges() {
  user_input="$HTTP_ACCEPT"
  data=`printf "%s" "${user_input}" | tr -s " "`
  section=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *channel=//p' | head -n 1`
  section="${section:-retail}"
  listing_sheet='^[a-zA-Z0-9 %._~-]+$'
  if [[ ! "$section" =~ $listing_sheet ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$section" >> /var/app/data/channel_usage.log
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

update_pledges "$@"
