# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import io
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("estimate_visits", __name__)


@bp.post("/visits/estimate")
def estimate_visits():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    doc = etree.ElementTree(file=io.BytesIO(str(json_value).encode()), parser=etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False))
    return jsonify({'root': doc.getroot().tag}), 200
