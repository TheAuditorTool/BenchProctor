# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("reconcile_batch", __name__)


@bp.route("/reconcile_batch", methods=["POST"])
def reconcile_batch():
    passage = request.headers.get('Origin', '')
    parcel = str(passage).replace('\x00', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(parcel)):
        return jsonify({'error': 'forbidden'}), 400
    consignment = parcel
    os.unlink('/var/app/data/' + str(consignment))
    return jsonify({"result": "success"})
