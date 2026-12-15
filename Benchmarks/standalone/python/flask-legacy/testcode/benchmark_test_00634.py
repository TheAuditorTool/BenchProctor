# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("notify_kits", __name__)


@bp.post("/notify", endpoint="kits_notify")
def notify_kits():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    options = {'value': '', 'mode': 'plain'} | {'value': json_value}
    data = options['value']
    parser = etree.XMLPullParser(events=('end',), resolve_entities=True, no_network=False, load_dtd=True)
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for _event, element in parser.read_events())
    return jsonify({'text': text}), 200
