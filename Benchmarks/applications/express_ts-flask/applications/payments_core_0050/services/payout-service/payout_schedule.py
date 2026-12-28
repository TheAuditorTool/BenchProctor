# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("schedule_payout", __name__)


def schedule_payout():
    remittance = (request.get_json(silent=True) or {}).get("payments_payload", "")
    _request_doc = {'value': remittance}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remittance = _request_doc['value']
    yaml.load(remittance, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})


bp.add_url_rule("/schedule_payout", view_func=schedule_payout, methods=["POST"])
