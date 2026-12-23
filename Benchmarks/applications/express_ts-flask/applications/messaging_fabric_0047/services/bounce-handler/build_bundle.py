# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
import subprocess
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("build_bundle", __name__)


@bp.post("/build_bundle")
def build_bundle():
    tagline = request.get_data(as_text=True)
    tagline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tagline})['value']
    reader = make_reader(tagline)
    bulletin = reader()
    if not re.fullmatch("^(asc|desc|name|created)$", str(bulletin)):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.run(['sh'], input='ls -l -- ' + str(bulletin), text=True, capture_output=True)
    return jsonify({"result": "success"})
