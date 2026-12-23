# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from pydantic import create_model


bp = Blueprint("fetch_batch", __name__)


@bp.post("/fetch_batch")
def fetch_batch():
    footnote = request.args.get('id', '')
    footnote = create_model('_RequestModel', value=(str | None, None))(value=footnote).value
    if footnote:
        summary = footnote
    else:
        summary = ''
    return '<div>' + str(summary) + '</div>'
