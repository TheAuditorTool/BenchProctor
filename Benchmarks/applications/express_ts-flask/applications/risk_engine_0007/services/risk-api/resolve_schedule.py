# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request


bp = Blueprint("resolve_schedule", __name__)


@bp.route("/resolve_schedule", methods=["POST"])
def resolve_schedule():
    headline = request.files['doc'].filename
    verdict = str(headline).replace('\x00', '')
    with open('/var/app/data/' + str(verdict), 'r') as fh:
        content = fh.read()
    return content
