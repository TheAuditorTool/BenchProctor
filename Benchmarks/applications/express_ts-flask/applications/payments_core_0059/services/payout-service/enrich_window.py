# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("enrich_window", __name__)


@bp.route("/enrich_window", methods=["POST"])
def enrich_window():
    summary = request.form.get('field', '')
    reader = make_reader(summary)
    remittance = reader()
    subprocess.run(['echo', remittance], shell=False)
    return jsonify({"result": "success"})
