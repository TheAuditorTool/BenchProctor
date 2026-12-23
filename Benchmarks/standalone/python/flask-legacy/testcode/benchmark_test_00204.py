# SPDX-License-Identifier: Apache-2.0
import io
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("prioritize_allocations", __name__)


@bp.post("/allocations/prioritize")
def prioritize_allocations():
    passage = request.headers.get('Referer', '')
    data = ' '.join(str(passage).split())
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    slot_row = io.StringIO()
    slot_row.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return slot_row.getvalue(), 200, {'Content-Type': 'text/html'}
