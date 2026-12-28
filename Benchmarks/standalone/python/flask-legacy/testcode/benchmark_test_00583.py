# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("summarize_parcels", __name__)


@bp.post("/summarize", endpoint="parcels_summarize")
def summarize_parcels():
    clause = request.files['upload'].read().decode('utf-8', 'ignore')
    clause = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': clause})['value']
    data = '%s' % str(clause)
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return jsonify({"result": "success"})
