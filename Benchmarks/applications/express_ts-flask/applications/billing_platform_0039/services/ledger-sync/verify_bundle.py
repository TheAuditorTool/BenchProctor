# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from pathlib import Path


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("verify_bundle", __name__)


@bp.route("/verify_bundle", methods=["POST"])
def verify_bundle():
    paragraph = request.headers.get('Authorization', '')
    reader = make_reader(paragraph)
    arrears = reader()
    remittance = os.path.join('/var/app/data', os.path.basename(arrears))
    Path(remittance).write_text('data')
    return jsonify({"result": "success"})
