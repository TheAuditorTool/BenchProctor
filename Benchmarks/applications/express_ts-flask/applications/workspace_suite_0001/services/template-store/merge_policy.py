# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("merge_policy", __name__)


@bp.route("/merge_policy", methods=["POST"])
def merge_policy():
    passage = request.headers.get('User-Agent', '')
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    parts = str(passage).split(',')
    heading = ' '.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(heading)):
        return jsonify({'error': 'forbidden'}), 400
    os.system('echo ' + str(heading))
    return jsonify({"result": "success"})
