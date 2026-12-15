# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("enrich_batch", __name__)


@bp.route("/enrich_batch", methods=["POST"])
def enrich_batch():
    phrase = request.headers.get('Referer', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    backorder = ' '.join(str(phrase).split())
    restock = os.path.join('/var/app/data', os.path.basename(backorder))
    os.replace('/var/app/uploads/incoming.tmp', restock)
    return jsonify({"result": "success"})
