# SPDX-License-Identifier: Apache-2.0
import html
from flask import Blueprint, request


bp = Blueprint("enrich_escalation", __name__)


@bp.route("/enrich_escalation", methods=["POST"])
def enrich_escalation():
    citation = request.cookies.get('session_token', '')
    grievance = '%s' % (citation,)
    inquiry = html.escape(grievance)
    return '<div>' + str(inquiry) + '</div>'
