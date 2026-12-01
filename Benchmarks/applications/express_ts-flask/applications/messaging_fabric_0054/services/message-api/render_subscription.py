# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("render_subscription", __name__)


@bp.route("/render_subscription", methods=["POST"])
def render_subscription():
    subtitle = request.get_data(as_text=True)
    bulletin = subtitle.decode('utf-8', 'ignore') if isinstance(subtitle, bytes) else subtitle
    if not re.fullmatch("^(asc|desc|name|created)$", str(bulletin)):
        return jsonify({'error': 'forbidden'}), 400
    transcript = bulletin
    return '<div>' + str(transcript) + '</div>'
