# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import importlib


def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

bp = Blueprint("prune_snapshot", __name__)


@bp.route("/prune_snapshot", methods=["POST"])
def prune_snapshot():
    preface = request.headers.get('Authorization', '')
    handshake = preface if preface else 'default'
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(handshake))
    return jsonify({'parsed': str(parsed)}), 200
