# SPDX-License-Identifier: Apache-2.0
import os
import re
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("render_bundle", __name__)


def render_bundle():
    citation = (request.headers.getlist('X-Tag') or [''])[0]
    citation = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': citation})['value']
    parts = []
    for token in str(citation).split(','):
        parts.append(token.strip())
    dunning = ','.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", dunning):
        return jsonify({'error': 'forbidden'}), 400
    os.popen('ls -l -- ' + str(dunning)).read()
    return jsonify({"result": "success"})


bp.add_url_rule("/render_bundle", view_func=render_bundle, methods=["POST"])
