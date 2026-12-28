# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields, validate, ValidationError
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("hold_tenants", __name__)


@bp.post("/tenants/hold")
def hold_tenants():
    requested = request.args.get('per_page', '25')
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9_.%]+\\Z"))})().load({'value': str(requested)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    passage = request.files['upload'].read().decode('utf-8', 'ignore')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    reader = make_reader(passage)
    data = reader()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return jsonify({"result": "success", "per_page": requested})
