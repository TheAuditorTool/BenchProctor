# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("collect_ledger", __name__)


@bp.route("/collect_ledger", methods=["POST"])
def collect_ledger():
    preface = request.files['upload'].read().decode('utf-8', 'ignore')
    preface = create_model('_RequestModel', value=(str | None, None))(value=preface).value
    subprocess.call(['echo', preface], shell=False)
    return jsonify({"result": "success"})
