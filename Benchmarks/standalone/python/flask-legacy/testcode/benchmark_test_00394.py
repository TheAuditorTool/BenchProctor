# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("extend_jobs", __name__)


@bp.post("/jobs/extend")
def extend_jobs():
    panel = request.files['upload'].read().decode('utf-8', 'ignore')
    panel = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': panel})['value']
    data = '%s' % str(panel)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    data = {'asc': 'sorted([3, 1, 2])', 'desc': 'sorted([3, 1, 2], reverse=True)', 'name': "'name'.title()", 'created': "len('created')"}[str(data)]
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return jsonify({"result": "success"})
