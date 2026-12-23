# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from pydantic import create_model


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("enrich_case", __name__)


@bp.route("/enrich_case", methods=["POST"])
def enrich_case():
    notice = request.files['upload'].read().decode('utf-8', 'ignore')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    verdict = RequestPayload(notice).value
    requests.get(str(verdict), allow_redirects=False)
    return jsonify({"result": "success"})
