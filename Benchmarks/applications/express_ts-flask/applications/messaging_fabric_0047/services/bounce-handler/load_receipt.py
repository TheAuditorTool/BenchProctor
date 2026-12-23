# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import os
from app_runtime import db_conn


bp = Blueprint("load_receipt", __name__)


@bp.post("/load_receipt")
def load_receipt():
    tagline = os.environ.get('MESSAGING_INPUT_0047', '')
    bulletin = tagline if tagline else 'default'
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(bulletin) + "'")
    return jsonify({"result": "success"})
