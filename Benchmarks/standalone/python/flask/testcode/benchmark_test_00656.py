# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify


bp = Blueprint("detail_portfolios", __name__)


@bp.post("/detail", endpoint="portfolios_detail")
def detail_portfolios():
    subject = request.headers.get('Authorization', '')
    kind = 'json' if str(subject).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(subject).strip()
        case _:
            data = str(subject)
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    os.replace('/var/app/uploads/incoming.tmp', checked_path)
    return jsonify({"result": "success"})
