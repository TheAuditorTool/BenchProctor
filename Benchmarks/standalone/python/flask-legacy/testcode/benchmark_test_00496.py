# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify


bp = Blueprint("extend_enrollments", __name__)


@bp.post("/extend", endpoint="enrollments_extend")
def extend_enrollments():
    caption = request.get_data(as_text=True)
    data = '%s' % (caption,)
    segment_sheet = json.loads(str(data))
    if segment_sheet is None:
        return jsonify({'error': 'no settings'}), 400
    sheet = segment_sheet.get('plan', 'basic')
    return jsonify({'plan': str(sheet)}), 200
