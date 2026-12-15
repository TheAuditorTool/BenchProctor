# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, send_file
from flask import request, jsonify
from pydantic import create_model


bp = Blueprint("suspend_collections", __name__)


@bp.post("/collections/suspend")
def suspend_collections():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    tag_header = create_model('_RequestModel', value=(str | None, None))(value=tag_header).value
    data = ' '.join(str(tag_header).split())
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return jsonify({'error': 'not found'}), 404
    return send_file(f'/var/app/documents/{record_id}.pdf', mimetype='application/pdf')
