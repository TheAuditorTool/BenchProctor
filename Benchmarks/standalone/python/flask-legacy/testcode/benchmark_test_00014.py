# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("archive_donations", __name__)


@bp.post("/archive", endpoint="donations_archive")
def archive_donations():
    user_id = request.args.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    def normalize(value):
        return value.strip()
    data = normalize(user_id)
    digest = hashlib.blake2b(str(data).encode(), digest_size=32).hexdigest()
    return jsonify({'digest': str(digest)}), 200
