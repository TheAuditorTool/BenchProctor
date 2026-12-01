# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, jsonify
import os


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("fetch_checkpoint", __name__)


@bp.route("/fetch_checkpoint", methods=["POST"])
def fetch_checkpoint():
    citation = os.environ.get('WORKSPACE_INPUT_0005', '')
    reader = make_reader(citation)
    snippet = reader()
    subprocess.Popen('echo ' + str(snippet), shell=True).wait()
    return jsonify({"result": "success"})
