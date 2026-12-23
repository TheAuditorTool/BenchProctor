# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
from flask import request, jsonify
import re


bp = Blueprint("normalize_batch", __name__)


@bp.post("/normalize_batch")
def normalize_batch():
    paragraph = request.headers.get('Authorization', '')
    verdict = ' '.join(str(paragraph).split())
    if not re.fullmatch("^(asc|desc|name|created)$", str(verdict)):
        return jsonify({'error': 'forbidden'}), 400
    return send_file('/var/app/data/' + str(verdict))
