# SPDX-License-Identifier: Apache-2.0
import os
import re
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("summarize_threshold", __name__)


@bp.route("/summarize_threshold", methods=["POST"])
def summarize_threshold():
    passage = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    rendition = [item for item in [passage, None] if item is not None][0]
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", rendition):
        return jsonify({'error': 'forbidden'}), 400
    os.unlink('/var/app/data/' + str(rendition))
    return jsonify({"result": "success"})
