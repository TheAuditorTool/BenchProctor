# SPDX-License-Identifier: Apache-2.0
import logging
from flask import Blueprint, request, jsonify
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

bp = Blueprint("update_departments", __name__)


@bp.post("/departments/update")
def update_departments():
    title = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    title = create_model('_RequestModel', value=(str | None, None))(value=title).value
    section_extent = []
    for remark in str(title).split(','):
        section_extent.append(remark.strip())
    data = ','.join(section_extent)
    logging.info('User action: ' + str(data))
    return jsonify({"result": "success"})
