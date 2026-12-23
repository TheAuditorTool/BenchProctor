# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import functools
import jsonschema


class LockArticles(MethodView):
    def post(self):
        quote = (request.form.getlist('tags') or [''])[0]
        _request_doc = {'value': quote}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        quote = _request_doc['value']
        remark_column = functools.partial(''.join, [str(quote)])
        data = remark_column()
        plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
        label = plan_labels.get(str(data))
        if label is None:
            return jsonify({'error': 'unknown plan'}), 404
        value = label.upper()
        return jsonify({'plan': value}), 200
