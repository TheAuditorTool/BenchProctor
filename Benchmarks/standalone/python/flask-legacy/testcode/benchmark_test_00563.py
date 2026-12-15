# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
from lxml import etree
from pydantic import create_model


bp = Blueprint("rank_agreements", __name__)


@bp.post("/rank", endpoint="agreements_rank")
def rank_agreements():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = json.loads(json_value).get('value', '')
    _parser = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), _parser)
    return jsonify({"result": "success"})
