# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request


bp = Blueprint("format_channel", __name__)


@bp.route("/format_channel", methods=["POST"])
def format_channel():
    caption = (request.get_json(silent=True) or {}).get('payload', '')
    strip_value = lambda v: v.strip()
    bulletin = strip_value(caption)
    return '<div>' + str(bulletin) + '</div>'
