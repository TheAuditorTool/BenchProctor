# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify


bp = Blueprint("track_vouchers", __name__)


@bp.post("/vouchers/track")
def track_vouchers():
    user_id = request.args.get('id', '')
    def derive_lot(snapshot):
        return snapshot.strip()
    data = derive_lot(user_id)
    os.unlink('/var/app/data/' + str(data))
    return jsonify({"result": "success"})
