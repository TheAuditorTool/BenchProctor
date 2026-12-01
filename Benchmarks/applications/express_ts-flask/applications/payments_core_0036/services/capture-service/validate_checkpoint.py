# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request


bp = Blueprint("validate_checkpoint", __name__)


@bp.route("/validate_checkpoint", methods=["POST"])
def validate_checkpoint():
    tagline = request.headers.get('Referer', '')
    ledger = str(tagline).replace('\x00', '')
    return '<div>' + str(ledger) + '</div>'
