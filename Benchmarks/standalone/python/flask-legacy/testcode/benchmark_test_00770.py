# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
from flask import request, jsonify
import re
import jsonschema


class SubmitVenues(MethodView):
    def post(self):
        tag_value = (request.form.getlist('tags') or [''])[0]
        _request_doc = {'value': tag_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        tag_value = _request_doc['value']
        data = '%s' % (tag_value,)
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        processed = data
        tree = etree.fromstring(b'<users><user name="admin"/></users>')
        tree.xpath('/users/user[@name="' + str(processed) + '"]')
        return jsonify({"result": "success"})
