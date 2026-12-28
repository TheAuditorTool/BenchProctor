# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import json
from flask import request, jsonify
from pydantic import create_model
import importlib


def derive_group(sample):
    quote_part = sample.pop('__type__', None)
    if quote_part is None:
        return sample
    sheet, _, draft = quote_part.rpartition('.')
    return getattr(importlib.import_module(sheet), draft)(**sample)

class SplitCollections(MethodView):
    def post(self):
        outline = request.headers.get('X-Custom-Header', '')
        outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
        data = [row_part for row_part in [outline, None] if row_part is not None][0]
        snapshot = json.JSONDecoder(object_hook=derive_group).decode(str(data))
        return jsonify({'parsed': str(snapshot)}), 200
