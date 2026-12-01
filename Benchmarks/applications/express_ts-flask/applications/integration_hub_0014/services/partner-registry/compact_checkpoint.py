# SPDX-License-Identifier: Apache-2.0
import bleach
from flask import Blueprint, request
from flask import render_template_string


bp = Blueprint("compact_checkpoint", __name__)


@bp.route("/compact_checkpoint", methods=["POST"])
def compact_checkpoint():
    excerpt = request.form.get('field', '')
    parts = str(excerpt).split(',')
    handshake = ' '.join(parts)
    wording = bleach.clean(handshake)
    return render_template_string('<div>{{ value|safe }}</div>', value=str(wording))
