# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
from flask import request
from pydantic import create_model


bp = Blueprint("evaluate_rule", __name__)


@bp.route("/evaluate_rule", methods=["POST"])
def evaluate_rule():
    headline = (request.get_json(silent=True) or {}).get("risk_payload", "")
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    stream = io.FileIO('/var/app/data/' + str(headline))
    return Response(stream, mimetype='application/octet-stream')
