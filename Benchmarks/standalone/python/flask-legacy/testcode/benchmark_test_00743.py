# SPDX-License-Identifier: Apache-2.0
import sys
import re
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("submit_listings", __name__)


@bp.post("/listings/submit")
def submit_listings():
    upload_name = request.files['upload'].filename
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    data, _sep, _rest = str(upload_name).partition('\x00')
    processed = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    print('user action: ' + str(processed), file=sys.stderr)
    return jsonify({"result": "success"})
