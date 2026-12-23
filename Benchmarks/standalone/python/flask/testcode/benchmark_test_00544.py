# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import io
from pydantic import create_model


bp = Blueprint("detail_teams", __name__)


@bp.post("/teams/detail")
def detail_teams():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    passage = io.StringIO()
    passage.write(str(nested_value))
    data = passage.getvalue()
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(notice_batch) <= 32 for notice_batch in data):
        return jsonify({'error': 'invalid redirect'}), 400
    return '', 302, {'Location': str(data)}
