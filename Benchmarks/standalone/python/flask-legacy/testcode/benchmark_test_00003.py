# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import request, jsonify
import re
from marshmallow import Schema, fields


def rate_wishlists():
    draft = (request.form.getlist('tags') or [''])[0]
    draft = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': draft})['value']
    parts = []
    for token in str(draft).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return jsonify({"result": "success"})
