# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from markupsafe import Markup
from flask import request, jsonify
from flask import render_template_string
import re
import jsonschema


class ShowJobs(MethodView):
    def post(self):
        field_value = request.form.get('field', '')
        _request_doc = {'value': field_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        field_value = _request_doc['value']
        data = str(field_value).replace('\x00', '')
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        processed = data
        content = Markup('<div>' + str(processed) + '</div>')
        return render_template_string('<section>{{ content }}</section>', content=content)
