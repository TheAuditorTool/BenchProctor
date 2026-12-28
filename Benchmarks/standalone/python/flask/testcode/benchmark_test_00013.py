# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import io
from flask import Blueprint, request, jsonify
from flask import session
import json
import defusedxml.ElementTree
from pydantic import create_model


bp = Blueprint("duplicate_events", __name__)


@bp.post("/duplicate", endpoint="events_duplicate")
def duplicate_events():
    requested = request.args.get('widgets', '<widgets/>')
    requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    session['widgets'] = requested
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    try:
        data = json.loads(json_value).get('value', json_value)
    except (json.JSONDecodeError, AttributeError):
        data = json_value
    doc = defusedxml.ElementTree.parse(io.BytesIO(str(data).encode()))
    return jsonify({'root': doc.getroot().tag}), 200
