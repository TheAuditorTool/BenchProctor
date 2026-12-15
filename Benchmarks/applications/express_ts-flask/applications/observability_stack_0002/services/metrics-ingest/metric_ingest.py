# SPDX-License-Identifier: Apache-2.0
import lxml.html
from flask import Blueprint, request


bp = Blueprint("ingest_metric", __name__)


@bp.route("/ingest_metric", methods=["POST"])
def ingest_metric():
    transcript = (request.get_json(silent=True) or {}).get("telemetry_payload", "")
    fragment = lxml.html.fragment_fromstring('<div>' + str(transcript) + '</div>', create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
