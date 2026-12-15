# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
import re
from flask import request, jsonify
from pydantic import create_model


bp = Blueprint("summarize_receipt", __name__)


@bp.route("/summarize_receipt", methods=["POST"])
def summarize_receipt():
    snippet = request.form.get('multipart_field', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", snippet):
        return jsonify({'error': 'forbidden'}), 400
    grievance = snippet
    return send_file('/var/app/data/' + str(grievance))
