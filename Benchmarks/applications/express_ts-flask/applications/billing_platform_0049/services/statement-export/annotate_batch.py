# SPDX-License-Identifier: Apache-2.0
import json
import numpy as np
from flask import Blueprint, request, jsonify


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("annotate_batch", __name__)


def annotate_batch():
    citation = request.cookies.get('session_token', '')
    reader = make_reader(citation)
    dunning = reader()
    arr = np.array(json.loads(str(dunning)))
    return jsonify({'items': int(arr.size)}), 200


bp.add_url_rule("/annotate_batch", view_func=annotate_batch, methods=["POST"])
