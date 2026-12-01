# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify


bp = Blueprint("fetch_policy", __name__)


@bp.route("/fetch_policy", methods=["POST"])
def fetch_policy():
    memo = request.files['upload'].filename
    bulletin = '%s' % (memo,)
    os.unlink('/var/app/data/' + str(bulletin))
    return jsonify({"result": "success"})
