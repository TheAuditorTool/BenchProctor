# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
import httpx
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("build_supplier", __name__)


def build_supplier():
    snippet = request.get_data(as_text=True)
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    form = FormData(payload=snippet)
    backorder = form.payload
    try:
        parsed = urlparse(backorder)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", backorder) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    with httpx.Client(base_url=str(backorder), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})


bp.post("/build_supplier")(build_supplier)
