# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("summarize_bundle", __name__)


@bp.post("/summarize_bundle")
def summarize_bundle():
    transcript = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': transcript}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    transcript = _request_doc['value']
    reader = make_reader(transcript)
    parcel = reader()
    os.unlink('/var/app/data/' + str(parcel))
    return jsonify({"result": "success"})
