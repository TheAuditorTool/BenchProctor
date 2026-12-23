#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_venues() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  quote="$user_input"
  case "$quote" in [=+@-]*|$'\t'*|$'\r'*) quote="'$quote";; esac
  jq -rn --arg name "$quote" '[$name, "active"] | @csv' >> /var/data/output.csv
}

finalize_venues "$@"
