# SPDX-License-Identifier: Apache-2.0
import os
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("publish_receipt", __name__)


@bp.route("/publish_receipt", methods=["POST"])
def publish_receipt():
    remark = request.form.get('field', '')
    parts = str(remark).split(',')
    voucher = ' '.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", voucher):
        return jsonify({'error': 'forbidden'}), 400
    backorder = voucher
    os.unlink('/var/app/data/' + str(backorder))
    return jsonify({"result": "success"})
