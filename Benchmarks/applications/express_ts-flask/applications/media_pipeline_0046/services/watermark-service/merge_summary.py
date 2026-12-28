# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import io
from marshmallow import Schema, fields


bp = Blueprint("merge_summary", __name__)


def merge_summary():
    remark = request.get_data(as_text=True)
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    buffer = io.StringIO()
    buffer.write(str(remark))
    montage = buffer.getvalue()
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    montage = destinations.get(str(montage), 'https://status.pycdn.io/health')
    requests.head(str(montage), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.post("/merge_summary")(merge_summary)
