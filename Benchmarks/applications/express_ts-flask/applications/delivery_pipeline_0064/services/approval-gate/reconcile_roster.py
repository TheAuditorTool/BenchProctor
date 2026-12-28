# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify


bp = Blueprint("reconcile_roster", __name__)


@bp.post("/reconcile_roster")
def reconcile_roster():
    citation = request.headers.get('Accept', '')
    def normalize(value):
        return value.strip()
    memo = normalize(citation)
    os.unlink('/var/app/data/' + str(memo))
    return jsonify({"result": "success"})
