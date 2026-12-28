# SPDX-License-Identifier: Apache-2.0
import io
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("prune_redaction", __name__)


def prune_redaction():
    memo = request.get_data(as_text=True)
    parts = []
    for token in str(memo).split(','):
        parts.append(token.strip())
    addendum = ','.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", addendum):
        return jsonify({'error': 'forbidden'}), 400
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(addendum) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}


bp.add_url_rule("/prune_redaction", view_func=prune_redaction, methods=["POST"])
