# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import urllib.parse
import re


bp = Blueprint("enrich_config", __name__)


@bp.post("/enrich_config")
def enrich_config():
    note = request.form.get('multipart_field', '')
    dossier = re.fullmatch(r'(.*)', str(note), re.DOTALL).group(1)
    dossier = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(dossier), '')
    with httpx.Client(base_url=str(dossier), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})
