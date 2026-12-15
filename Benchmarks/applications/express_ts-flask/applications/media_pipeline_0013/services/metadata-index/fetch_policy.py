# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
from pathlib import Path


bp = Blueprint("fetch_policy", __name__)


@bp.route("/fetch_policy", methods=["POST"])
def fetch_policy():
    synopsis = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    synopsis = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': synopsis})['value']
    montage = synopsis if synopsis else 'default'
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", montage):
        return jsonify({'error': 'forbidden'}), 400
    rendition = montage
    Path('/var/app/data/' + str(rendition)).write_text('data')
    return jsonify({"result": "success"})
