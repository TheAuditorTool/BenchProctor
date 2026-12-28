# SPDX-License-Identifier: Apache-2.0
import hashlib
import io
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("rank_badges", __name__)


@bp.post("/badges/rank")
def rank_badges():
    panel = request.headers.get('Accept', '')
    panel = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': panel})['value']
    data = '%s' % (panel,)
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return jsonify({'digest': str(digest)}), 200
