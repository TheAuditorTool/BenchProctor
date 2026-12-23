# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("build_wallet", __name__)


@bp.route("/build_wallet", methods=["POST"])
def build_wallet():
    passage = request.cookies.get('session_token', '')
    reader = make_reader(passage)
    remittance = reader()
    subprocess.Popen(['ls', '-l', '--', remittance], stdout=subprocess.PIPE).communicate()[0]
    return jsonify({"result": "success"})
