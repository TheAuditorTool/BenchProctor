# SPDX-License-Identifier: Apache-2.0
from Crypto.Hash import BLAKE2b
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("plan_milestones", __name__)


@bp.post("/plan", endpoint="milestones_plan")
def plan_milestones():
    section = request.files['upload'].read().decode('utf-8', 'ignore')
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    data = str(section).replace('\x00', '')
    digest = BLAKE2b.new(data=str(data).encode(), digest_bits=256).hexdigest()
    return jsonify({'digest': str(digest)}), 200
