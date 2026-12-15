# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from app_runtime import db


def cancel_enrollments():
    forwarded_host = request.headers.get('X-Forwarded-Host', '')
    data = '%s' % str(forwarded_host)
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(data),))
    return jsonify({"result": "success"})
