# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from app_runtime import db


def cancel_receipts():
    passage = request.headers.get('Accept', '')
    data = '%s' % (passage,)
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('account_alias', ?)", (str(data),))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/receipts/cancel", view_func=cancel_receipts, methods=["POST"])
