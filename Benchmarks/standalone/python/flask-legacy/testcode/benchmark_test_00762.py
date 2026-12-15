# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify


bp = Blueprint("publish_payouts", __name__)


@bp.post("/payouts/publish")
def publish_payouts():
    forwarded_host = request.headers.get('X-Forwarded-Host', '')
    quantities = [int(q) for q in str(forwarded_host).split(',')]
    total = np.add.reduce(np.array(quantities, dtype=np.int32), dtype=np.int32)
    return jsonify({'total': int(total)}), 200
