# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import json
from flask import request, jsonify
from pydantic import create_model
import importlib


def assemble_page(page):
    caption_block = page.pop('__type__', None)
    if caption_block is None:
        return page
    paragraph, _, text = caption_block.rpartition('.')
    return getattr(importlib.import_module(paragraph), text)(**page)

class MergeLocations(MethodView):
    def post(self):
        content = (request.form.getlist('tags') or [''])[0]
        content = create_model('_RequestModel', value=(str | None, None))(value=content).value
        deliver_sheet = lambda cell_slip: cell_slip.strip()
        data = deliver_sheet(content)
        listing = json.JSONDecoder(object_hook=assemble_page).decode(str(data))
        return jsonify({'parsed': str(listing)}), 200
