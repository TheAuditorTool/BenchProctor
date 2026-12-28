# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
import jsonschema
from pathlib import Path


bp = Blueprint("reconcile_screening", __name__)


def reconcile_screening():
    headline = request.form.get('field', '')
    _request_doc = {'value': headline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    headline = _request_doc['value']
    options = {'value': '', 'mode': 'plain'} | {'value': headline}
    verdict = options['value']
    if not re.fullmatch("^(asc|desc|name|created)$", str(verdict)):
        return jsonify({'error': 'forbidden'}), 400
    Path('/var/app/data/' + str(verdict)).write_text('data')
    return jsonify({"result": "success"})


bp.add_url_rule("/reconcile_screening", view_func=reconcile_screening, methods=["POST"])
