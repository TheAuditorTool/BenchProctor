# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("compact_digest", __name__)


@bp.route("/compact_digest", methods=["POST"])
def compact_digest():
    memo = request.cookies.get('session_token', '')
    reader = make_reader(memo)
    handshake = reader()
    with open('/var/app/data/' + str(handshake), 'r') as fh:
        content = fh.read()
    return content
