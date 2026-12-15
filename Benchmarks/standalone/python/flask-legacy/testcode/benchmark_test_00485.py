# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import request, jsonify
from marshmallow import Schema, fields


def close_shipments():
    field_value = request.form.get('field', '')
    field_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field_value})['value']
    parser = etree.XMLPullParser(events=('end',), resolve_entities=False, no_network=True, load_dtd=False)
    parser.feed(str(field_value).encode())
    text = ''.join(element.text or '' for _event, element in parser.read_events())
    return jsonify({'text': text}), 200
