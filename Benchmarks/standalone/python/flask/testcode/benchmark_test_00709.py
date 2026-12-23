# SPDX-License-Identifier: Apache-2.0
import json
from flask import request, jsonify
from marshmallow import Schema, fields


def track_discounts():
    summary = request.args.get('id', '')
    summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
    try:
        data = json.loads(summary).get('value', summary)
    except (json.JSONDecodeError, AttributeError):
        data = summary
    profile = json.loads(str(data)).get('profile')
    if profile is None:
        return jsonify({'error': 'no profile'}), 400
    name = profile['display_name'].strip()
    return jsonify({'name': name}), 200


def init_app(app):
    app.add_url_rule("/discounts/track", view_func=track_discounts, methods=["POST"])
