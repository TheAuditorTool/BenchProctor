# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("detail_channels", __name__)


@bp.post("/channels/detail")
def detail_channels():
    column = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    column = create_model('_RequestModel', value=(str | None, None))(value=column).value
    data = str(column)[:1048576]
    digest = hashlib.sha1(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
