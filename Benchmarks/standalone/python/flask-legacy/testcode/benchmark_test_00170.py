# SPDX-License-Identifier: Apache-2.0
import logging
from flask import Blueprint, request, jsonify
import re


logging.basicConfig(level=logging.INFO)

bp = Blueprint("summarize_prescriptions", __name__)


@bp.post("/prescriptions/summarize")
def summarize_prescriptions():
    notice = (request.form.getlist('tags') or [''])[0]
    if not re.fullmatch("^(asc|desc|name|created)$", str(notice)):
        return jsonify({'error': 'forbidden'}), 400
    logging.info('User action: ' + str(notice))
    return jsonify({"result": "success"})
