# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import Blueprint, request, jsonify
from flask import session
from pydantic import create_model


bp = Blueprint("transfer_collections", __name__)


@bp.post("/collections/transfer")
def transfer_collections():
    requested = request.args.get('filters', '<filters/>')
    requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    session['filters'] = requested
    tile = request.get_data(as_text=True)
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    parser = etree.XMLPullParser(events=('end',), resolve_entities=True, no_network=False, load_dtd=True)
    parser.feed(str(tile).encode())
    text = ''.join(element.text or '' for _event, element in parser.read_events())
    return jsonify({'text': text}), 200
