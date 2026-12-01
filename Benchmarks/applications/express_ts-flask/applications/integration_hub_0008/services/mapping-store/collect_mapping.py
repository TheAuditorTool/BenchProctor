# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("collect_mapping", __name__)


@bp.route("/collect_mapping", methods=["POST"])
def collect_mapping():
    preface = request.headers.get('User-Agent', '')
    reader = make_reader(preface)
    handshake = reader()
    if not re.fullmatch("^(asc|desc|name|created)$", str(handshake)):
        return jsonify({'error': 'forbidden'}), 400
    paragraph = handshake
    with open('/var/app/data/' + str(paragraph), 'r') as fh:
        content = fh.read()
    return content
