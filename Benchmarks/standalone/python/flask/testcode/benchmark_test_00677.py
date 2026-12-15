# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from Crypto.Hash import SHA256
from flask import request, jsonify
from pydantic import create_model


class ConfirmListings(MethodView):
    def post(self):
        xml_value = request.get_data(as_text=True)
        xml_value = create_model('_RequestModel', value=(str | None, None))(value=xml_value).value
        data = '%s' % (xml_value,)
        digest = SHA256.new(str(data).encode()).hexdigest()
        return jsonify({'digest': str(digest)}), 200
