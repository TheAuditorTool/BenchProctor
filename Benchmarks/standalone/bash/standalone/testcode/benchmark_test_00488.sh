#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_devices() {
  extent="${HTTP_X_LOCALE:-en_US}"
  phrase_group='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$extent" =~ $phrase_group ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$extent" >> /var/app/data/locale_usage.log
  user_input="$HTTP_X_FORWARDED_HOST"
  data=""
  while IFS= read -r caption || [ -n "$caption" ]; do if [ -n "$caption" ]; then data+="$caption"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  card='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$data" =~ $card ]]; then echo "invalid"; exit 1; fi
  _ldif=$(printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$data")
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

confirm_devices "$@"
