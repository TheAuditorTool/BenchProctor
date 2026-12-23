# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import request, jsonify
from flask import session
import defusedxml.ElementTree
from pydantic import create_model


def detail_carriers():
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    column = {'value': '', 'mode': 'plain'} | {'value': multipart_value}
    data = column['value']
    requested = request.args.get('widgets', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
        session['widgets'] = requested
    parser = etree.XMLPullParser(events=('end',), resolve_entities=True, no_network=False, load_dtd=True)
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for _event, element in parser.read_events())
    return jsonify({'text': text}), 200
