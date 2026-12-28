# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("collect_batch", __name__)


@bp.post("/collect_batch")
def collect_batch():
    citation = request.headers.get('Authorization', '')
    citation = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': citation})['value']
    memo = '%s' % (citation,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(memo)):
        return jsonify({'error': 'forbidden'}), 400
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(memo) + '</div>')
    return resp
