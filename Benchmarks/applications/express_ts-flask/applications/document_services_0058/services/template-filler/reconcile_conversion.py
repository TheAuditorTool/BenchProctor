# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import json


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("reconcile_conversion", __name__)


@bp.route("/reconcile_conversion", methods=["POST"])
def reconcile_conversion():
    heading = request.headers.get('X-Forwarded-For', '')
    reader = make_reader(heading)
    addendum = reader()
    parsed = json.loads(addendum)
    return jsonify({'parsed': str(parsed)}), 200
