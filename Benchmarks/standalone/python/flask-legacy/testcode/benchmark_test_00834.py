# SPDX-License-Identifier: Apache-2.0
import hashlib
import io
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("detail_donations", __name__)


@bp.post("/detail", endpoint="donations_detail")
def detail_donations():
    segment = request.headers.get('Referer', '')
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    data = '%s' % (segment,)
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'sha3_256').hexdigest()
    return jsonify({'digest': str(digest)}), 200
