# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import request, jsonify
from pydantic import create_model


def schedule_coupons():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = [sentence for sentence in [json_value, None] if sentence is not None][0]
    parser = etree.XMLPullParser(events=('end',), resolve_entities=True, no_network=False, load_dtd=True)
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for _event, element in parser.read_events())
    return jsonify({'text': text}), 200


def init_app(app):
    app.add_url_rule("/coupons/schedule", view_func=schedule_coupons, methods=["POST"])
