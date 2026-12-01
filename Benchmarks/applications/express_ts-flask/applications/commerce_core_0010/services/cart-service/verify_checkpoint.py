# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, jsonify
from app_runtime import db


bp = Blueprint("verify_checkpoint", __name__)


@bp.route("/verify_checkpoint", methods=["POST"])
def verify_checkpoint():
    transcript = db.fetch_one('SELECT text FROM comments LIMIT 1')
    voucher, _sep, _rest = str(transcript).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", voucher):
        return jsonify({'error': 'forbidden'}), 400
    backorder = voucher
    return '<div>' + str(backorder) + '</div>'
