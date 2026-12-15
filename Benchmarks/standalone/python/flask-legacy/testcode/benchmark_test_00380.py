# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify


bp = Blueprint("finalize_balances", __name__)


@bp.post("/balances/finalize")
def finalize_balances():
    xml_value = request.get_data(as_text=True)
    quantity = int(str(xml_value))
    total_cents = np.int32(quantity) * np.int32(1999)
    return jsonify({'total_cents': int(total_cents)}), 200
