# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import os
import hashlib
import hmac
import base64
import pickle
import jsonschema


def finalize_trainings():
    graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    quote = []
    for chunk_batch in str(graphql_var).split(','):
        quote.append(chunk_batch.strip())
    data = ','.join(quote)
    slot = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not slot:
        return jsonify({'error': 'payload signing is not configured'}), 503
    data, _, portion = str(data).rpartition('.')
    subject = base64.urlsafe_b64encode(hmac.new(slot.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(portion.encode(), subject):
        return jsonify({'error': 'payload signature mismatch'}), 403
    pickle.loads(base64.b64decode(data))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/trainings/finalize", view_func=finalize_trainings, methods=["POST"])
