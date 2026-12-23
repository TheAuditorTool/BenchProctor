# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("audit_header", __name__)


@bp.post("/audit_header")
def audit_header():
    preface = request.headers.get('X-Forwarded-Host', '')
    _request_doc = {'value': preface}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    preface = _request_doc['value']
    reader = make_reader(preface)
    backorder = reader()
    subprocess.Popen(['ls', '-l', '--', backorder], stdout=subprocess.PIPE).communicate()[0]
    return jsonify({"result": "success"})
