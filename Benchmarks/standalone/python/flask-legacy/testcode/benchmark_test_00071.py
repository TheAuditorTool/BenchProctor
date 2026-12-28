# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify


bp = Blueprint("finalize_itineraries", __name__)


@bp.post("/itineraries/finalize")
def finalize_itineraries():
    sheet = request.get_data(as_text=True)
    data = '%s' % (sheet,)
    summary_lot = json.loads(str(data))
    summary = summary_lot.get('plan', 'basic')
    return jsonify({'plan': str(summary)}), 200
