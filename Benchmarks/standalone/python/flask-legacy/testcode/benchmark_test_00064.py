# SPDX-License-Identifier: Apache-2.0
from Crypto.Hash import MD4
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("rate_jobs", __name__)


@bp.post("/rate", endpoint="jobs_rate")
def rate_jobs():
    section = request.form.get('field', '')
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    data = ','.join(map(str.strip, str(section).split(',')))
    digest = MD4.new(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
