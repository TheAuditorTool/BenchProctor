# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("activate_estimates", __name__)


@bp.post("/estimates/activate")
def activate_estimates():
    passage = (request.form.getlist('tags') or [''])[0]
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    pending = list(str(passage).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    digest = hashlib.sha1(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
