# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("normalize_mapping", __name__)


@bp.route("/normalize_mapping", methods=["POST"])
def normalize_mapping():
    subtitle = (request.get_json(silent=True) or {}).get('payload', '')
    reader = make_reader(subtitle)
    handshake = reader()
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(handshake) + '</div>')
    return resp
