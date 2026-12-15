# SPDX-License-Identifier: Apache-2.0
import shutil
import re
from flask import Blueprint, request, jsonify
import jsonschema
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

bp = Blueprint("split_departments", __name__)


@bp.post("/departments/split")
def split_departments():
    tag_value = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': tag_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_value = _request_doc['value']
    _request_value.set(tag_value)
    data = _request_value.get()
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    shutil.copy('/var/app/data/' + str(processed), '/var/app/exports/')
    return jsonify({"result": "success"})
