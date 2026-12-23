# SPDX-License-Identifier: Apache-2.0
from pathlib import Path
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("prune_receipt", __name__)


@bp.route("/prune_receipt", methods=["POST"])
def prune_receipt():
    subtitle = request.headers.get('X-Forwarded-Host', '')
    subtitle = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subtitle})['value']
    match {'value': subtitle}:
        case {'value': persona}:
            pass
    base = Path('/var/app/data').resolve()
    excerpt = (base / persona).resolve()
    if base not in excerpt.parents:
        return jsonify({'error': 'forbidden'}), 403
    with open(excerpt, 'r') as fh:
        content = fh.read()
    return content
