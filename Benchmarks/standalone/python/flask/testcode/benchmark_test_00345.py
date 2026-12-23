# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import json
from dataclasses import dataclass
from flask import request, jsonify
from pydantic import create_model
import importlib


@dataclass
class BulletinPiece:
    payload: str
    content_type: str = 'text/plain'
def compose_page(quote):
    heading_extent = quote.pop('__type__', None)
    if heading_extent is None:
        return quote
    passage, _, summary = heading_extent.rpartition('.')
    return getattr(importlib.import_module(passage), summary)(**quote)

class UnlockSeasons(MethodView):
    def post(self):
        excerpt = request.headers.get('Authorization', '')
        excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
        excerpt_row = BulletinPiece(payload=excerpt)
        data = excerpt_row.payload
        caption = json.JSONDecoder(object_hook=compose_page).decode(str(data))
        return jsonify({'parsed': str(caption)}), 200
