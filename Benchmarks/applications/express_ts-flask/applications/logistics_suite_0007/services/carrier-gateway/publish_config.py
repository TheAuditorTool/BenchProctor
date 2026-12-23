# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import re
from flask import request, jsonify


bp = Blueprint("publish_config", __name__)


@bp.post("/publish_config")
def publish_config():
    footnote = (request.get_json(silent=True) or {}).get('payload', '')
    consignment = '%s' % (footnote,)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", consignment):
        return jsonify({'error': 'forbidden'}), 400
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(consignment) + '</div>')
    return resp
