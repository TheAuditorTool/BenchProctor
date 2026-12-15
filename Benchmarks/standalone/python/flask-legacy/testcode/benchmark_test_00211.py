# SPDX-License-Identifier: Apache-2.0
import shutil
import re
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("detail_expenses", __name__)


@bp.post("/expenses/detail")
def detail_expenses():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = '%s' % (json_value,)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    shutil.copy('/var/app/data/' + str(processed), '/var/app/exports/')
    return jsonify({"result": "success"})
