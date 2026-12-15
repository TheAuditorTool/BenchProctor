# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model


bp = Blueprint("publish_receipt", __name__)


@bp.route("/publish_receipt", methods=["POST"])
def publish_receipt():
    note = request.headers.get('X-Forwarded-Host', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    parts = []
    for token in str(note).split(','):
        parts.append(token.strip())
    grievance = ','.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(grievance)):
        return jsonify({'error': 'forbidden'}), 400
    inquiry = grievance
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(inquiry) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}
