# SPDX-License-Identifier: Apache-2.0
import logging
import re
from flask import Blueprint, request, jsonify


logging.basicConfig(level=logging.INFO)

bp = Blueprint("finalize_channels", __name__)


@bp.post("/finalize", endpoint="channels_finalize")
def finalize_channels():
    section = request.form.get('multipart_field', '')
    if section:
        data = section
    else:
        data = ''
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    logging.info('User action: ' + str(data))
    return jsonify({"result": "success"})
