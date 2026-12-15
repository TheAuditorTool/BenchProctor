# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import base64
import pickle
from app_runtime import db


bp = Blueprint("format_summary", __name__)


def format_summary():
    note = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    fields = {'value': note}
    addendum = fields.get('value', '')
    pickle.loads(base64.b64decode(addendum))
    return jsonify({"result": "success"})


bp.post("/format_summary")(format_summary)
