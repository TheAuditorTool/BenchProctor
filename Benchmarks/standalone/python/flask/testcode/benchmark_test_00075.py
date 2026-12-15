# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify


bp = Blueprint("reopen_proposals", __name__)


@bp.post("/reopen", endpoint="proposals_reopen")
def reopen_proposals():
    referer_value = request.headers.get('Referer', '')
    data = '%s' % str(referer_value)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return jsonify({"result": "success"})
