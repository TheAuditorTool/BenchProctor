# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from pydantic import create_model


bp = Blueprint("summarize_schedule", __name__)


def summarize_schedule():
    notice = (request.get_json(silent=True) or {}).get('payload', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    restock, _sep, _rest = str(notice).partition('\x00')
    with open('/var/app/data/' + str(restock), 'r') as fh:
        content = fh.read()
    return content


bp.post("/summarize_schedule")(summarize_schedule)
