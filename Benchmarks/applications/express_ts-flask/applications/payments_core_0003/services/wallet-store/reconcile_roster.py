# SPDX-License-Identifier: Apache-2.0
import os
import re
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("reconcile_roster", __name__)


def reconcile_roster():
    notice = request.args.get('id', '')
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    strip_value = lambda v: v.strip()
    remittance = strip_value(notice)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", remittance):
        return jsonify({'error': 'forbidden'}), 400
    os.system('echo ' + str(remittance))
    return jsonify({"result": "success"})


bp.post("/reconcile_roster")(reconcile_roster)
