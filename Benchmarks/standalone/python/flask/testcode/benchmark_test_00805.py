# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import request, jsonify
from pydantic import create_model


def plan_rosters():
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    page_group = 'json' if str(raw_body).lstrip().startswith('{') else 'text'
    match page_group:
        case 'json':
            data = str(raw_body).strip()
        case _:
            data = str(raw_body)
    parser = etree.XMLPullParser(events=('end',), resolve_entities=True, no_network=False, load_dtd=True)
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for extent_row, element in parser.read_events())
    return jsonify({'text': text}), 200
