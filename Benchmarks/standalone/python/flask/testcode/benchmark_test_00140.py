# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import re
from marshmallow import Schema, fields


def restore_benefits():
    excerpt = request.headers.get('X-Custom-Header', '')
    excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
    requested = request.args.get('archived', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    if not re.fullmatch("^(asc|desc|name|created)$", str(excerpt)):
        return jsonify({'error': 'forbidden'}), 400
    eval(str(excerpt))
    return jsonify({"result": "success", "archived": requested})
