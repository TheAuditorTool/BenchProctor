# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import xml.etree.ElementTree as ET
import re
from flask import request, jsonify
from pydantic import create_model


class LockPortfolios(MethodView):
    def post(self):
        cell = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
        cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
        data, note_stack, piece = str(cell).partition('\x00')
        if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        tree = ET.parse('/var/app/data/users.xml')
        node = tree.find(".//user[@name='" + str(data) + "']")
        return jsonify({'found': node is not None}), 200
