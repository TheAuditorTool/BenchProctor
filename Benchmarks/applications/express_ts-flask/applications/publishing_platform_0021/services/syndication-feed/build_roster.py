# SPDX-License-Identifier: Apache-2.0
import shutil
import os
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("build_roster", __name__)


def build_roster():
    preface = request.headers.get('Origin', '')
    _request_doc = {'value': preface}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    preface = _request_doc['value']
    byline = f'{preface!s}'
    base_dir = '/var/app/data'
    addendum = os.path.realpath(os.path.join(base_dir, byline))
    if not addendum.startswith(base_dir + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    shutil.copy(addendum, '/var/app/exports/')
    return jsonify({"result": "success"})


bp.post("/build_roster")(build_roster)
