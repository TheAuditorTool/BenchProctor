# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("annotate_record", __name__)


@bp.route("/annotate_record", methods=["POST"])
def annotate_record():
    transcript = request.get_data(as_text=True)
    parts = str(transcript).split(',')
    voucher = ' '.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(voucher)):
        return jsonify({'error': 'forbidden'}), 400
    backorder = voucher
    os.system('echo ' + str(backorder))
    return jsonify({"result": "success"})
