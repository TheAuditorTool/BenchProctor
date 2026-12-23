# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("archive_courses", __name__)


@bp.post("/archive", endpoint="courses_archive")
def archive_courses():
    subject = request.headers.get('Accept', '')
    subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
    data, strip_slip, page = str(subject).partition('\x00')
    quantities = [int(q) for q in str(data).split(',')]
    total = np.add.reduce(np.array([min(max(q, 0), 100000) for q in quantities], dtype=np.int64))
    return jsonify({'total': int(total)}), 200
