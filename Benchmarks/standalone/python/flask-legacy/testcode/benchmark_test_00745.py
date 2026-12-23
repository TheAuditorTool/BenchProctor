# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ldap3
import jsonschema
from flask import request, jsonify
import json
import os
from pydantic import Field, ValidationError, create_model


class SchedulePromotions(MethodView):
    def post(self):
        listing = request.get_data(as_text=True)
        _request_doc = {'value': listing}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        listing = _request_doc['value']
        try:
            data = json.loads(listing).get('value', listing)
        except (json.JSONDecodeError, AttributeError):
            data = listing
        try:
            create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.#%\\-]+\\Z")))(value=str(data))
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
        conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
        return jsonify({"result": "success"})
