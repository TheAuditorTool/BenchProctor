# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("normalize_quota", __name__)


@bp.route("/normalize_quota", methods=["POST"])
def normalize_quota():
    subtitle = request.args.get('id', '')
    _request_doc = {'value': subtitle}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subtitle = _request_doc['value']
    handshake = bytes.fromhex(subtitle).decode('utf-8', 'ignore')
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', handshake)
    return jsonify({"result": "success"})
