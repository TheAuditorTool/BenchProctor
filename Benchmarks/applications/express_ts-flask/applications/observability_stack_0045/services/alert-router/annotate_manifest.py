# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
import httpx
from flask import Blueprint, request, jsonify
import urllib.parse
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("annotate_manifest", __name__)


def annotate_manifest():
    heading = request.headers.get('X-Custom-Header', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    form = FormData(payload=heading)
    cohort = form.payload
    cohort = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(cohort), '')
    with httpx.Client(base_url=str(cohort), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})


bp.post("/annotate_manifest")(annotate_manifest)
