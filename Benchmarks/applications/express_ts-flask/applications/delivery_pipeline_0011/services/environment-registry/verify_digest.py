# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("verify_digest", __name__)


def verify_digest():
    passage = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    pending = list(str(passage).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    phrase = ','.join(collected)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if phrase not in allowed:
        return jsonify({'error': 'forbidden'}), 403
    caption = '/var/app/data/' + phrase
    os.unlink(caption)
    return jsonify({"result": "success"})


bp.post("/verify_digest")(verify_digest)
