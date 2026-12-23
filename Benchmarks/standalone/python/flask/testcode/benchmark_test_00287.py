# SPDX-License-Identifier: Apache-2.0
import io
import xml.sax
from flask import Blueprint, request, jsonify
from flask import session
import json
import defusedxml.ElementTree
from pydantic import create_model


bp = Blueprint("cancel_purchases", __name__)


@bp.post("/purchases/cancel")
def cancel_purchases():
    requested = request.args.get('widgets', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested).tag
        session['widgets'] = requested
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    try:
        data = json.loads(json_value).get('value', json_value)
    except (json.JSONDecodeError, AttributeError):
        data = json_value
    parser = xml.sax.make_parser()
    parser.setFeature(xml.sax.handler.feature_external_ges, True)
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return jsonify({"result": "success"})
