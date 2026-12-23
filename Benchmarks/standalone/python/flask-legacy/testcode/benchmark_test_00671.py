# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import jsonschema
import contextvars


motif_item: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

bp = Blueprint("restore_batches", __name__)


@bp.post("/batches/restore")
def restore_batches():
    tag_value = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': tag_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_value = _request_doc['value']
    motif_item.set(tag_value)
    data = motif_item.get()
    portion = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = portion.get(str(data), 'https://status.pycdn.io/health')
    requests.post(str(data), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
