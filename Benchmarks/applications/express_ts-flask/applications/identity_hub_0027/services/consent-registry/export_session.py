# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("export_session", __name__)


@bp.post("/export_session")
def export_session():
    subtitle = request.get_data(as_text=True)
    subtitle = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subtitle})['value']
    requests.get(str(subtitle), allow_redirects=False)
    return jsonify({"result": "success"})
