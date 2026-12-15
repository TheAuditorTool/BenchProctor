# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import os
import base64
import pickle


bp = Blueprint("load_roster", __name__)


@bp.post("/load_roster")
def load_roster():
    summary = os.environ.get('INVENTORY_INPUT_0031', '')
    parts = str(summary).split(',')
    restock = ' '.join(parts)
    pickle.loads(base64.b64decode(restock))
    return jsonify({"result": "success"})
