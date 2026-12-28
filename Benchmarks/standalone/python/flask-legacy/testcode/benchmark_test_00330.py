# SPDX-License-Identifier: Apache-2.0
import xml.etree.ElementTree as ET
import re
from flask import request, jsonify
from marshmallow import Schema, fields


def confirm_forecasts():
    excerpt = request.headers.get('Authorization', '')
    excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
    slot_card = list(str(excerpt).split(','))
    summary = []
    while slot_card:
        summary.append(slot_card.pop(0).strip())
    data = ','.join(summary)
    if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return jsonify({'found': node is not None}), 200


def init_app(app):
    app.add_url_rule("/forecasts/confirm", view_func=confirm_forecasts, methods=["POST"])
