# SPDX-License-Identifier: Apache-2.0
import io
import xml.sax
from flask import request, jsonify
from flask import session
import defusedxml.ElementTree
from pydantic import create_model


def duplicate_facilities():
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = f'{raw_body!s}'
    requested = request.args.get('columns', '<columns/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    session['columns'] = requested
    parser = xml.sax.make_parser()
    parser.setFeature(xml.sax.handler.feature_external_ges, False)
    parser.setFeature(xml.sax.handler.feature_external_pes, False)
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return jsonify({"result": "success"})
