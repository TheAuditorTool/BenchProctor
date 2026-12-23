# SPDX-License-Identifier: Apache-2.0
import io
import xml.sax
import defusedxml.sax
from flask import Blueprint, request, jsonify
from flask import session
from lxml import etree
from pydantic import create_model


bp = Blueprint("suspend_events", __name__)


@bp.post("/events/suspend")
def suspend_events():
    requested = request.args.get('filters', '<filters/>')
    requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    session['filters'] = requested
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    card = {'value': '', 'mode': 'plain'} | {'value': multipart_value}
    data = card['value']
    parser = defusedxml.sax.make_parser()
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return jsonify({"result": "success"})
