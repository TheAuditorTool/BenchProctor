# SPDX-License-Identifier: Apache-2.0
import io
import xml.sax
import defusedxml.sax
from flask import request, jsonify
from pydantic import create_model


def reschedule_installments():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    parts = str(json_value).split(',')
    data = ' '.join(parts)
    parser = defusedxml.sax.make_parser()
    parser.forbid_dtd = True
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return jsonify({"result": "success"})
