# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import xml.etree.ElementTree as ET
from flask import request, jsonify
from pydantic import create_model


class DuplicateCredits(MethodView):
    def post(self):
        piece = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
        piece = create_model('_RequestModel', value=(str | None, None))(value=piece).value
        data, field_batch, item = str(piece).partition('\x00')
        data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        tree = ET.parse('/var/app/data/users.xml')
        node = tree.find(".//user[@name='" + str(data) + "']")
        return jsonify({'found': node is not None}), 200
