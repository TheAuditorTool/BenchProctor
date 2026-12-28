# SPDX-License-Identifier: Apache-2.0
import logging
import re
from flask import Blueprint, request, jsonify
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

bp = Blueprint("create_prescriptions", __name__)


@bp.post("/create", endpoint="prescriptions_create")
def create_prescriptions():
    detail = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    detail = create_model('_RequestModel', value=(str | None, None))(value=detail).value
    block_part = []
    for field in str(detail).split(','):
        block_part.append(field.strip())
    data = ','.join(block_part)
    data = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    logging.info('User action: ' + str(data))
    return jsonify({"result": "success"})
