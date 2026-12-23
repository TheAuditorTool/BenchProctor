# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model


bp = Blueprint("extend_periods", __name__)


@bp.post("/extend", endpoint="periods_extend")
def extend_periods():
    portion = request.headers.get('X-Forwarded-Host', '')
    portion = create_model('_RequestModel', value=(str | None, None))(value=portion).value
    data = re.fullmatch(r'(.*)', str(portion), re.DOTALL).group(1)
    requested = request.args.get('verbose', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    eval(str(data))
    return jsonify({"result": "success", "verbose": requested})
