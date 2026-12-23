# SPDX-License-Identifier: Apache-2.0
import io
import xml.sax
from flask import Blueprint, request, jsonify
from flask import session
from lxml import etree
from pydantic import create_model


bp = Blueprint("reconcile_packages", __name__)


@bp.post("/reconcile", endpoint="packages_reconcile")
def reconcile_packages():
    requested = request.args.get('filters', '<filters/>')
    requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    session['filters'] = requested
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    piece = {'value': '', 'mode': 'plain'} | {'value': multipart_value}
    data = piece['value']
    parser = xml.sax.make_parser()
    parser.setFeature(xml.sax.handler.feature_external_ges, True)
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return jsonify({"result": "success"})
