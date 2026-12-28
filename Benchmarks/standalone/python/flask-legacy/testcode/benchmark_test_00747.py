# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


@dataclass
class PamphletGroup:
    payload: str
    content_type: str = 'text/plain'

def merge_reviews():
    summary = request.headers.get('Accept', '')
    summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
    segment_row = PamphletGroup(payload=summary)
    data = segment_row.payload
    result = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = result['name']
    return jsonify({'name': str(value)}), 200


def init_app(app):
    app.add_url_rule("/reviews/merge", view_func=merge_reviews, methods=["POST"])
