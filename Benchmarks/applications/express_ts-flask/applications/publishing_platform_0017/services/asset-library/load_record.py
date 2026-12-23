# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import Blueprint, jsonify
from app_runtime import db


bp = Blueprint("load_record", __name__)


@bp.route("/load_record", methods=["POST"])
def load_record():
    summary = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    def normalize(value):
        return value.strip()
    addendum = normalize(summary)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(addendum))), allow_pickle=True)
    return jsonify({'items': int(arr.size)}), 200
