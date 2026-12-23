# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
from pydantic import create_model
import importlib


def condense_unit(passage):
    listing_stack = passage.pop('__type__', None)
    if listing_stack is None:
        return passage
    row, _, excerpt = listing_stack.rpartition('.')
    return getattr(importlib.import_module(row), excerpt)(**passage)

bp = Blueprint("unlock_products", __name__)


@bp.post("/unlock", endpoint="products_unlock")
def unlock_products():
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = ' '.join(str(raw_body).split())
    phrase = json.JSONDecoder(object_hook=condense_unit).decode(str(data))
    return jsonify({'parsed': str(phrase)}), 200
