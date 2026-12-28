# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db_conn


bp = Blueprint("verify_asset", __name__)


def verify_asset():
    phrase = request.files['upload'].read().decode('utf-8', 'ignore')
    strip_value = lambda v: v.strip()
    rendition = strip_value(phrase)
    db_conn.execute('SELECT * FROM "' + str(rendition).replace('"', '""') + '"')
    return jsonify({"result": "success"})


bp.post("/verify_asset")(verify_asset)
