# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import re
import jsonschema
import importlib


def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

bp = Blueprint("verify_survey", __name__)


def verify_survey():
    passage = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    inquiry = re.fullmatch(r'(.*)', str(passage), re.DOTALL).group(1)
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(inquiry))
    return jsonify({'parsed': str(parsed)}), 200


bp.add_url_rule("/verify_survey", view_func=verify_survey, methods=["POST"])
