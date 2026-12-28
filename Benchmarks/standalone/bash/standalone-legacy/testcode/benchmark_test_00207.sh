#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_coupons() {
  user_input="$HTTP_X_FORWARDED_FOR"
  reset_code=`openssl rand -hex 16`
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$user_input" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

submit_coupons "$@"
