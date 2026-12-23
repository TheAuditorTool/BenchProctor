# SPDX-License-Identifier: Apache-2.0
import logging
import re
from flask import Blueprint, request, jsonify
import io


logging.basicConfig(level=logging.INFO)

bp = Blueprint("extend_carriers", __name__)


@bp.post("/extend", endpoint="carriers_extend")
def extend_carriers():
    detail = (request.form.getlist('tags') or [''])[0]
    section_page = io.StringIO()
    section_page.write(str(detail))
    data = section_page.getvalue()
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    logging.info('User action: ' + str(data))
    return jsonify({"result": "success"})
