# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import Blueprint, request, jsonify
from flask import session
import defusedxml.ElementTree
from pydantic import create_model


bp = Blueprint("extend_vehicles", __name__)


@bp.post("/vehicles/extend")
def extend_vehicles():
    requested = request.args.get('columns', '<columns/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    session['columns'] = requested
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    def prepare_row(excerpt):
        yield excerpt
    data = next(prepare_row(multipart_value))
    parser = etree.XMLPullParser(events=('end',), resolve_entities=True, no_network=False, load_dtd=True)
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for _event, element in parser.read_events())
    return jsonify({'text': text}), 200
