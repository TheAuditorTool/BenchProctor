# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("activate_shifts", __name__)


@bp.post("/shifts/activate")
def activate_shifts():
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    def normalize(value):
        return value.strip()
    data = normalize(raw_body)
    parser = etree.XMLPullParser(events=('end',), resolve_entities=False, no_network=True, load_dtd=False)
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for _event, element in parser.read_events())
    return jsonify({'text': text}), 200
