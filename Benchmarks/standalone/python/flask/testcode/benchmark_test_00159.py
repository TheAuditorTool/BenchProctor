# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("settle_channels", __name__)


@bp.post("/channels/settle")
def settle_channels():
    title = request.form.get('field', '')
    title = create_model('_RequestModel', value=(str | None, None))(value=title).value
    data = ','.join(map(str.strip, str(title).split(',')))
    digest = hashlib.md5(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
