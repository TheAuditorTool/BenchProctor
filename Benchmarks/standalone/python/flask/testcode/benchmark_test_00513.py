# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("plan_courses", __name__)


@bp.post("/plan", endpoint="courses_plan")
def plan_courses():
    tile = request.headers.get('Accept', '')
    tile = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tile})['value']
    excerpt_leaf = []
    for heading in str(tile).split(','):
        excerpt_leaf.append(heading.strip())
    data = ','.join(excerpt_leaf)
    digest = hashlib.md5(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
