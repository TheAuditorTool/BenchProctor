# SPDX-License-Identifier: Apache-2.0
import hmac
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("list_coupons", __name__)


@bp.post("/coupons/list")
def list_coupons():
    panel = request.form.get('field', '')
    panel = create_model('_RequestModel', value=(str | None, None))(value=panel).value
    title_column = list(str(panel).split(','))
    heading = []
    while title_column:
        heading.append(title_column.pop(0).strip())
    data = ','.join(heading)
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), 'sha256').hexdigest()
    return jsonify({'digest': str(digest)}), 200
