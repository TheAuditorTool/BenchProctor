# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import request, jsonify
from pydantic import create_model


def archive_trainings():
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = str(raw_body).replace('\x00', '')
    parser = etree.XMLPullParser(events=('end',), resolve_entities=True, no_network=False, load_dtd=True)
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for _event, element in parser.read_events())
    return jsonify({'text': text}), 200
