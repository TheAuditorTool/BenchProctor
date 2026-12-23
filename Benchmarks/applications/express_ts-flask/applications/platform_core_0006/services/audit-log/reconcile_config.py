# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
import importlib


def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

bp = Blueprint("reconcile_config", __name__)


@bp.route("/reconcile_config", methods=["POST"])
def reconcile_config():
    transcript = request.files['upload'].read().decode('utf-8', 'ignore')
    transcript = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': transcript})['value']
    parts = []
    for token in str(transcript).split(','):
        parts.append(token.strip())
    handshake = ','.join(parts)
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(handshake))
    return jsonify({'parsed': str(parsed)}), 200
