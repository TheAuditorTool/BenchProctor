# SPDX-License-Identifier: Apache-2.0
import shutil
import re
from flask import Blueprint, request, jsonify
import jsonschema


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("resolve_config", __name__)


def resolve_config():
    subtitle = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': subtitle}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subtitle = _request_doc['value']
    remittance = RequestPayload(subtitle).value
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", remittance):
        return jsonify({'error': 'forbidden'}), 400
    shutil.copy('/var/app/data/' + str(remittance), '/var/app/exports/')
    return jsonify({"result": "success"})


bp.post("/resolve_config")(resolve_config)
