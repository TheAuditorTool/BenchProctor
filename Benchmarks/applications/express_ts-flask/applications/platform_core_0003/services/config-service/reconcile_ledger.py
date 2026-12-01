# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, render_template_string


bp = Blueprint("reconcile_ledger", __name__)


@bp.route("/reconcile_ledger/<path_param>", methods=["POST"])
def reconcile_ledger(path_param):
    excerpt = path_param
    strip_value = lambda v: v.strip()
    persona = strip_value(excerpt)
    return render_template_string('<div>{{ value|safe }}</div>', value=str(persona))
