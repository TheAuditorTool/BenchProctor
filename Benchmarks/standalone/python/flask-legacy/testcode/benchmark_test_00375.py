# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import xml.etree.ElementTree as ET
from flask import request, jsonify
from marshmallow import Schema, fields


class UnlockDrivers(MethodView):
    def post(self):
        block = request.headers.get('Authorization', '')
        block = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': block})['value']
        part_lot = list(str(block).split(','))
        snapshot = []
        while part_lot:
            snapshot.append(part_lot.pop(0).strip())
        data = ','.join(snapshot)
        try:
            data = float(data)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
        tree = ET.parse('/var/app/data/users.xml')
        node = tree.find(".//user[@name='" + str(data) + "']")
        return jsonify({'found': node is not None}), 200
