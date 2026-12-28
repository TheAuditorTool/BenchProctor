# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
from pydantic import create_model
import importlib


def gather_piece(slot):
    slot_row = slot.pop('__type__', None)
    if slot_row is None:
        return slot
    quote, _, row = slot_row.rpartition('.')
    return getattr(importlib.import_module(quote), row)(**slot)

bp = Blueprint("reopen_partners", __name__)


@bp.post("/reopen", endpoint="partners_reopen")
def reopen_partners():
    subject = (request.form.getlist('tags') or [''])[0]
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    data = '%s' % (subject,)
    slot_tile = json.JSONDecoder(object_hook=gather_piece).decode(str(data))
    return jsonify({'parsed': str(slot_tile)}), 200
