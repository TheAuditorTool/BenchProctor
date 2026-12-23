# SPDX-License-Identifier: Apache-2.0
import sys
from flask import Blueprint, request, jsonify


bp = Blueprint("activate_refunds", __name__)


@bp.post("/refunds/activate")
def activate_refunds():
    segment = request.form.get('multipart_field', '')
    match {'value': segment}:
        case {'value': data}:
            pass
    print('user action: ' + str(data), file=sys.stderr)
    return jsonify({"result": "success"})
