# SPDX-License-Identifier: Apache-2.0
import os
import re
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("render_policy", __name__)


@bp.route("/render_policy", methods=["POST"])
def render_policy():
    remark = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    dunning = remark if remark else 'default'
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", dunning):
        return jsonify({'error': 'forbidden'}), 400
    os.unlink('/var/app/data/' + str(dunning))
    return jsonify({"result": "success"})
