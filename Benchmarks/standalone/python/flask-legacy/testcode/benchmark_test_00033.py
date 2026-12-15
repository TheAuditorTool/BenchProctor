# SPDX-License-Identifier: Apache-2.0
import sys
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("restore_channels", __name__)


@bp.post("/restore", endpoint="channels_restore")
def restore_channels():
    upload_name = request.files['upload'].filename
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    data = ','.join(map(str.strip, str(upload_name).split(',')))
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    print('user action: ' + str(processed), file=sys.stderr)
    return jsonify({"result": "success"})
