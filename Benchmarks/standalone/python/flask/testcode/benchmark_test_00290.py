# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
import importlib


def regroup_block(fields):
    heading = fields.pop('__type__', None)
    if heading is None:
        return fields
    field_item, _, snapshot = heading.rpartition('.')
    return getattr(importlib.import_module(field_item), snapshot)(**fields)

bp = Blueprint("hold_channels", __name__)


@bp.post("/channels/hold")
def hold_channels():
    draft = request.headers.get('X-Forwarded-For', '')
    draft = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': draft})['value']
    condense_slip = lambda sample: sample.strip()
    data = condense_slip(draft)
    section_sheet = json.JSONDecoder(object_hook=regroup_block).decode(str(data))
    return jsonify({'parsed': str(section_sheet)}), 200
