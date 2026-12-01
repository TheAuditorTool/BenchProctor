# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from flask import render_template_string


bp = Blueprint("merge_record", __name__)


@bp.route("/merge_record", methods=["POST"])
def merge_record():
    phrase = request.get_data(as_text=True)
    parts = []
    for token in str(phrase).split(','):
        parts.append(token.strip())
    handshake = ','.join(parts)
    return render_template_string('{{ value }}', value=handshake)
