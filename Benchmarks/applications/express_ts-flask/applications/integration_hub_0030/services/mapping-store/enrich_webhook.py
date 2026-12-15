# SPDX-License-Identifier: Apache-2.0
from urllib.parse import unquote
import re
from flask import Blueprint, request, jsonify
import subprocess
import jsonschema


bp = Blueprint("enrich_webhook", __name__)


@bp.post("/enrich_webhook")
def enrich_webhook():
    phrase = request.args.get('id', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    handshake = unquote(phrase)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", handshake):
        return jsonify({'error': 'forbidden'}), 400
    paragraph = handshake
    subprocess.run(['sh'], input='ls -l -- ' + str(paragraph), text=True, capture_output=True)
    return jsonify({"result": "success"})
