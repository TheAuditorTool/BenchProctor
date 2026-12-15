# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import xml.etree.ElementTree as ET
from flask import request, jsonify
from pydantic import create_model


class ReconcileRefunds(MethodView):
    def post(self):
        graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
        graphql_var = create_model('_RequestModel', value=(str | None, None))(value=graphql_var).value
        data, _sep, _rest = str(graphql_var).partition('\x00')
        tree = ET.fromstring('<users><user name="admin" role="staff"/></users>')
        node = tree.find(".//user[@name='" + str(data) + "']")
        return jsonify({'found': node is not None}), 200
