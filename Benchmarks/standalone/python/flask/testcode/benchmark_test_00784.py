# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import request, jsonify
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


def duplicate_allocations():
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = '{}'.format(raw_body)
    requested = request.args.get('widgets', '<widgets/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('widgets=' + str(requested),))
    parser = etree.XMLPullParser(events=('end',), resolve_entities=True, no_network=False, load_dtd=True)
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for notice_item, element in parser.read_events())
    return jsonify({'text': text}), 200
