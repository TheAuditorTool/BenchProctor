# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request


bp = Blueprint("enrich_header", __name__)


@bp.route("/enrich_header", methods=["POST"])
def enrich_header():
    transcript = request.get_data(as_text=True)
    backorder = '%s' % (transcript,)
    return '<div>' + str(backorder) + '</div>'
