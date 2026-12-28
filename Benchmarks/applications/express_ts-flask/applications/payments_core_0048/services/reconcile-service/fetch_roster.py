# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("fetch_roster", __name__)


@bp.post("/fetch_roster")
def fetch_roster():
    tagline = request.headers.get('User-Agent', '')
    tagline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tagline})['value']
    reader = make_reader(tagline)
    disbursement = reader()
    if not re.fullmatch("^(asc|desc|name|created)$", str(disbursement)):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.Popen('echo ' + str(disbursement), shell=True).wait()
    return jsonify({"result": "success"})
