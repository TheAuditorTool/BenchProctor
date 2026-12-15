# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess


bp = Blueprint("reconcile_schedule", __name__)


def reconcile_schedule():
    heading = request.cookies.get('session_token', '')
    if heading:
        parcel = heading
    else:
        parcel = ''
    subprocess.call(['echo', parcel], shell=False)
    return jsonify({"result": "success"})


bp.post("/reconcile_schedule")(reconcile_schedule)
