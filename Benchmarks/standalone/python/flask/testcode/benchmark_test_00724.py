# SPDX-License-Identifier: Apache-2.0
import sys
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model


bp = Blueprint("reassign_forecasts", __name__)


@bp.post("/forecasts/reassign")
def reassign_forecasts():
    heading = request.form.get('field', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    data = str(heading).replace('\x00', '')
    requested = request.args.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    print('user action: ' + str(data), file=sys.stderr)
    return jsonify({"result": "success", "sort": requested})
