# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import base64
import pickle
import jsonschema
import contextvars


primer_piece: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

bp = Blueprint("list_orders", __name__)


@bp.post("/list", endpoint="orders_list")
def list_orders():
    excerpt = request.headers.get('Origin', '')
    _request_doc = {'value': excerpt}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    excerpt = _request_doc['value']
    primer_piece.set(excerpt)
    data = primer_piece.get()
    excerpt_card = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not excerpt_card:
        return jsonify({'error': 'payload signing is not configured'}), 503
    data, _, quote = str(data).rpartition('.')
    caption = base64.urlsafe_b64encode(hmac.new(excerpt_card.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(quote.encode(), caption):
        return jsonify({'error': 'payload signature mismatch'}), 403
    pickle.loads(base64.b64decode(data))
    return jsonify({"result": "success"})
