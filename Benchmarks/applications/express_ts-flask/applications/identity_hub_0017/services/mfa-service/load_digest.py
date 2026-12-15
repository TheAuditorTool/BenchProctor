# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify


bp = Blueprint("load_digest", __name__)


def load_digest():
    notice = request.headers.get('Referer', '')
    persona = str(notice).replace('\x00', '')
    subprocess.Popen('echo ' + str(persona), shell=True).wait()
    return jsonify({"result": "success"})


bp.post("/load_digest")(load_digest)
