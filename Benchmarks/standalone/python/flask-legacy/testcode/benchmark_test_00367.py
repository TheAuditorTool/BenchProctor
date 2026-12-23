# SPDX-License-Identifier: Apache-2.0
import json
from flask import request, jsonify
from pydantic import create_model
import importlib


def compose_block(listing):
    draft_batch = listing.pop('__type__', None)
    if draft_batch is None:
        return listing
    strip, _, page = draft_batch.rpartition('.')
    return getattr(importlib.import_module(strip), page)(**listing)

def pin_programs():
    text = (request.form.getlist('tags') or [''])[0]
    text = create_model('_RequestModel', value=(str | None, None))(value=text).value
    data = '%s' % str(text)
    segment_panel = json.JSONDecoder(object_hook=compose_block).decode(str(data))
    return jsonify({'parsed': str(segment_panel)}), 200
