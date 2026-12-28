# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import io


bp = Blueprint("activate_tickets", __name__)


@bp.post("/tickets/activate")
def activate_tickets():
    row = request.headers.get('X-Forwarded-Host', '')
    row_stack = io.StringIO()
    row_stack.write(str(row))
    data = row_stack.getvalue()
    quote = json.JSONDecoder().decode(str(data))
    return jsonify({'parsed': str(quote)}), 200
