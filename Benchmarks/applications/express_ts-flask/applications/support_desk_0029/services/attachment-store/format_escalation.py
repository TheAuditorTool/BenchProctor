# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, Response
from flask import request


bp = Blueprint("format_escalation", __name__)


@bp.route("/format_escalation", methods=["POST"])
def format_escalation():
    transcript = request.get_data(as_text=True)
    inquiry = json.loads(transcript).get('value', '')
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(inquiry) + '</div>')
    return resp
