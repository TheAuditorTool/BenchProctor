# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import csv
from flask import request, jsonify
import jsonschema


class ExtendWishlists(MethodView):
    def post(self):
        upload_name = request.files['upload'].filename
        _request_doc = {'value': upload_name}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        upload_name = _request_doc['value']
        data = f'{upload_name!s}'
        with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
            writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
            writer.writeheader()
            writer.writerows([{'name': str(data), 'status': 'active'}])
        return jsonify({"result": "success"})
