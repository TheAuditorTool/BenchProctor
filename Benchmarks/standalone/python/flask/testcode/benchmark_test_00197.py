# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, current_app
from flask import request, jsonify
import jsonschema


bp = Blueprint("rank_trips", __name__)


@bp.post("/rank", endpoint="trips_rank")
def rank_trips():
    memo = request.files['upload'].filename
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    condense_slip = lambda entry_strip: entry_strip.strip()
    data = condense_slip(memo)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    current_app.config['ACTIVE_TENANT'] = str(data)
    return jsonify({"result": "success"})
