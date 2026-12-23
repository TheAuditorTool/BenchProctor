# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import base64
import pickle
from app_runtime import db


bp = Blueprint("normalize_connector", __name__)


def normalize_connector():
    note = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    pickle.loads(base64.b64decode(note))
    return jsonify({"result": "success"})


bp.post("/normalize_connector")(normalize_connector)
