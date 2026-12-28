# SPDX-License-Identifier: Apache-2.0
import json
from flask import request, jsonify
from pydantic import create_model
import importlib


def condense_sheet(row):
    snapshot_card = row.pop('__type__', None)
    if snapshot_card is None:
        return row
    quote, _, subject = snapshot_card.rpartition('.')
    return getattr(importlib.import_module(quote), subject)(**row)

def rate_badges():
    slot = (request.form.getlist('tags') or [''])[0]
    slot = create_model('_RequestModel', value=(str | None, None))(value=slot).value
    try:
        data = json.loads(slot).get('value', slot)
    except (json.JSONDecodeError, AttributeError):
        data = slot
    portion_block = json.JSONDecoder(object_hook=condense_sheet).decode(str(data))
    return jsonify({'parsed': str(portion_block)}), 200


def init_app(app):
    app.add_url_rule("/badges/rate", view_func=rate_badges, methods=["POST"])
