# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("format_config", __name__)


@bp.route("/format_config", methods=["POST"])
def format_config():
    caption = (request.get_json(silent=True) or {}).get('payload', '')
    reader = make_reader(caption)
    gauge = reader()
    subprocess.run(['echo', gauge], shell=False)
    return jsonify({"result": "success"})
