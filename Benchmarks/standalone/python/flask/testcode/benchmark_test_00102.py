# SPDX-License-Identifier: Apache-2.0
import os
from dataclasses import dataclass
from flask import request, jsonify
import jsonschema


@dataclass
class LedgerLeaf:
    payload: str
    content_type: str = 'text/plain'

def pause_articles():
    topic = request.headers.get('Origin', '')
    _request_doc = {'value': topic}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    topic = _request_doc['value']
    part_line = LedgerLeaf(payload=topic)
    data = part_line.payload
    os.unlink('/var/app/data/' + str(data))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/articles/pause", view_func=pause_articles, methods=["POST"])
