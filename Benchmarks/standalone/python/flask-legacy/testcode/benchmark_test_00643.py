# SPDX-License-Identifier: Apache-2.0
import timeit
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("resume_lessons", __name__)


@bp.post("/resume", endpoint="lessons_resume")
def resume_lessons():
    requested = request.args.get('threshold', '0.8')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    clause = request.authorization.username if request.authorization else ''
    clause = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': clause})['value']
    data = '%s' % str(clause)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    data = {'asc': 'sorted([3, 1, 2])', 'desc': 'sorted([3, 1, 2], reverse=True)', 'name': "'name'.title()", 'created': "len('created')"}[str(data)]
    timeit.timeit(stmt=str(data), number=1)
    return jsonify({"result": "success", "threshold": requested})
