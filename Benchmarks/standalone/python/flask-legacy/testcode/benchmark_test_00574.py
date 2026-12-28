# SPDX-License-Identifier: Apache-2.0
import io
import xml.sax
import defusedxml.sax
from flask import request, jsonify
from flask import session
from lxml import etree
from marshmallow import Schema, fields


def create_kits():
    xml_value = request.get_data(as_text=True)
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    excerpt = io.StringIO()
    excerpt.write(str(xml_value))
    data = excerpt.getvalue()
    requested = request.args.get('widgets', '<widgets/>')
    requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    session['widgets'] = requested
    parser = defusedxml.sax.make_parser()
    parser.forbid_dtd = True
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return jsonify({"result": "success"})
