# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jsonschema
from pathlib import Path


bp = Blueprint("summarize_workspace", __name__)


def summarize_workspace():
    caption = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    synopsis = ' '.join(str(caption).split())
    Path('/var/app/data/' + str(synopsis)).write_text('data')
    return jsonify({"result": "success"})


bp.add_url_rule("/summarize_workspace", view_func=summarize_workspace, methods=["POST"])
