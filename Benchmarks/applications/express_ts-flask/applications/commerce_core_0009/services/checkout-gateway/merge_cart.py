# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("merge_cart", __name__)


@bp.route("/merge_cart", methods=["POST"])
def merge_cart():
    paragraph = request.headers.get('X-Forwarded-For', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", paragraph):
        return jsonify({'error': 'forbidden'}), 400
    voucher = paragraph
    return '<div>' + str(voucher) + '</div>'
