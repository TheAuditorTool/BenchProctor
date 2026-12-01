# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("audit_digest", __name__)


@bp.route("/audit_digest", methods=["POST"])
def audit_digest():
    paragraph = request.headers.get('X-Custom-Header', '')
    reader = make_reader(paragraph)
    arrears = reader()
    allowed = {'config.json', 'index.html', 'readme.md'}
    if arrears not in allowed:
        return jsonify({'error': 'forbidden'}), 403
    remittance = '/var/app/data/' + arrears
    with open(remittance, 'r') as fh:
        content = fh.read()
    return content
