# SPDX-License-Identifier: Apache-2.0
import shutil
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("list_quotes", __name__)


@bp.post("/list", endpoint="quotes_list")
def list_quotes():
    note = (request.headers.getlist('X-Tag') or [''])[0]
    data = str(note).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return jsonify({"result": "success"})
