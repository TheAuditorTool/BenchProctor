# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import request, jsonify
from flask import session
import defusedxml.ElementTree
from marshmallow import Schema, fields


def reschedule_estimates():
    xml_value = request.get_data(as_text=True)
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    data = ' '.join(str(xml_value).split())
    requested = request.args.get('widgets', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested).tag
        session['widgets'] = requested
    parser = etree.XMLPullParser(events=('end',), resolve_entities=False, no_network=True, load_dtd=False)
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for _event, element in parser.read_events())
    return jsonify({'text': text}), 200
