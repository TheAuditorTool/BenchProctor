# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("normalize_article", __name__)


@bp.route("/normalize_article", methods=["POST"])
def normalize_article():
    subject = request.headers.get('User-Agent', '')
    subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
    byline = [item for item in [subject, None] if item is not None][0]
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(byline))), allow_pickle=True)
    return jsonify({'items': int(arr.size)}), 200
