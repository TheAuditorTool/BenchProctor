# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify


bp = Blueprint("transfer_tasks", __name__)


@bp.post("/transfer", endpoint="tasks_transfer")
def transfer_tasks():
    referer_value = request.headers.get('Referer', '')
    data = ','.join(map(str.strip, str(referer_value).split(',')))
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return jsonify({"result": "success"})
