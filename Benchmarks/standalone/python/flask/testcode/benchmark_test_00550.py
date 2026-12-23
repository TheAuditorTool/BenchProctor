# SPDX-License-Identifier: Apache-2.0
import hmac
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("merge_credits", __name__)


@bp.post("/merge", endpoint="credits_merge")
def merge_credits():
    block = request.get_data(as_text=True)
    block = create_model('_RequestModel', value=(str | None, None))(value=block).value
    data = block.decode('utf-8', 'ignore') if isinstance(block, bytes) else block
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), 'sha256').hexdigest()
    return jsonify({'digest': str(digest)}), 200
