# SPDX-License-Identifier: Apache-2.0
import html
from flask import Blueprint, request


bp = Blueprint("load_window", __name__)


@bp.route("/load_window", methods=["POST"])
def load_window():
    heading = request.headers.get('Referer', '')
    grievance = ' '.join(str(heading).split())
    verdict = html.escape(grievance)
    return '<div>' + str(verdict) + '</div>'
