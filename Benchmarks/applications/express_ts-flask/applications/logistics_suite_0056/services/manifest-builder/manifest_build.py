# SPDX-License-Identifier: Apache-2.0
import html
from flask import Blueprint, request


bp = Blueprint("build_manifest", __name__)


@bp.route("/build_manifest", methods=["POST"])
def build_manifest():
    note = (request.get_json(silent=True) or {}).get("shipping_payload", "")
    consignment = html.escape(note)
    return '<div>' + str(consignment) + '</div>'
