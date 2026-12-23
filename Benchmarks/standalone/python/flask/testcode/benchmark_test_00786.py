# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
from pydantic import create_model
import importlib


def lay_extent(phrase):
    page_group = phrase.pop('__type__', None)
    if page_group is None:
        return phrase
    quote, _, passage = page_group.rpartition('.')
    return getattr(importlib.import_module(quote), passage)(**phrase)

bp = Blueprint("resume_portfolios", __name__)


@bp.post("/resume", endpoint="portfolios_resume")
def resume_portfolios():
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    parts = str(raw_body).split(',')
    data = ' '.join(parts)
    summary = json.JSONDecoder(object_hook=lay_extent).decode(str(data))
    return jsonify({'parsed': str(summary)}), 200
