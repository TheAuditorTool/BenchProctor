# SPDX-License-Identifier: Apache-2.0
import json
from flask import request, jsonify
from pydantic import create_model
import importlib


def convert_leaf(summary):
    draft_item = summary.pop('__type__', None)
    if draft_item is None:
        return summary
    caption, _, phrase = draft_item.rpartition('.')
    return getattr(importlib.import_module(caption), phrase)(**summary)

def tally_receipts():
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    def present_line(excerpt):
        return excerpt.strip()
    data = present_line(raw_body)
    chunk_item = json.JSONDecoder(object_hook=convert_leaf).decode(str(data))
    return jsonify({'parsed': str(chunk_item)}), 200


def init_app(app):
    app.add_url_rule("/receipts/tally", view_func=tally_receipts, methods=["POST"])
