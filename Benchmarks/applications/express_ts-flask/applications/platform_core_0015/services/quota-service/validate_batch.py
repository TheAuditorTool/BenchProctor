# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from flask import render_template_string


bp = Blueprint("validate_batch", __name__)


@bp.route("/validate_batch", methods=["POST"])
def validate_batch():
    note = request.headers.get('X-Custom-Header', '')
    handshake, _sep, _rest = str(note).partition('\x00')
    return render_template_string('{{ value }}', value=handshake)
