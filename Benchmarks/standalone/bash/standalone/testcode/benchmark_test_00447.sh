#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_tenants() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

extend_tenants "$@"
