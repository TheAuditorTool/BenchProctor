# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from flask import render_template_string


bp = Blueprint("prune_manifest", __name__)


@bp.route("/prune_manifest", methods=["POST"])
def prune_manifest():
    passage = request.headers.get('X-Forwarded-For', '')
    persona = ' '.join(str(passage).split())
    return render_template_string('<div>{{ value }}</div>', value=str(persona))
