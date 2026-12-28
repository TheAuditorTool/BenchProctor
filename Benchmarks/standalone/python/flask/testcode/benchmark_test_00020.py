# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import flash
import re
from flask import jsonify
import jsonschema


def present_leaf(row):
    def regroup_stack():
        return row.strip()
    return regroup_stack

class PlanGuests(MethodView):
    def post(self, path_param):
        draft_item = path_param
        _request_doc = {'value': draft_item}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        draft_item = _request_doc['value']
        segment = present_leaf(draft_item)
        data = segment()
        if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        flash(str(data), 'notice')
        return jsonify({'queued': True}), 200
