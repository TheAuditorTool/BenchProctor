# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request
from flask import render_template_string
from pydantic import create_model


bp = Blueprint("validate_address", __name__)


def validate_address():
    remark = (request.get_json(silent=True) or {}).get("shipping_payload", "")
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    return Response(render_template_string('<div>{{ value }}</div>', value=str(remark)), mimetype='text/html')


bp.post("/validate_address")(validate_address)
