# SPDX-License-Identifier: Apache-2.0
import sys
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("summarize_wishlists", __name__)


@bp.post("/wishlists/summarize")
def summarize_wishlists():
    cell = request.get_data(as_text=True)
    field_piece = []
    for field in str(cell).split(','):
        field_piece.append(field.strip())
    data = ','.join(field_piece)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    print('user action: ' + str(data), file=sys.stderr)
    return jsonify({"result": "success"})
