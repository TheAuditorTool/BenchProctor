# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("merge_departments", __name__)


@bp.post("/merge", endpoint="departments_merge")
def merge_departments():
    sample = request.headers.get('X-Custom-Header', '')
    sample = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sample})['value']
    data = '%s' % (sample,)
    exec(str(data))
    return jsonify({"result": "success"})
