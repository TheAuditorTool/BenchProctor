# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
import io
from pydantic import create_model


bp = Blueprint("resolve_summary", __name__)


@bp.route("/resolve_summary", methods=["POST"])
def resolve_summary():
    caption = request.headers.get('X-Custom-Header', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    buffer = io.StringIO()
    buffer.write(str(caption))
    restock = buffer.getvalue()
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", restock):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/app/data/' + str(restock), 'r') as fh:
        content = fh.read()
    return content
