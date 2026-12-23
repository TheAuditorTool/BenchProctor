# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("render_receipt", __name__)


@bp.route("/render_receipt", methods=["POST"])
def render_receipt():
    excerpt = (request.headers.getlist('X-Tag') or [''])[0]
    excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
    if not re.fullmatch("^(asc|desc|name|created)$", str(excerpt)):
        return jsonify({'error': 'forbidden'}), 400
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(excerpt))
    return jsonify({"result": "success"})
