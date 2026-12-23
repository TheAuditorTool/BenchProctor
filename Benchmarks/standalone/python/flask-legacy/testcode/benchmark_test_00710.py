# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import zlib
from flask import request, jsonify
import jsonschema


class PrioritizeAppointments(MethodView):
    def post(self):
        section = request.files['upload'].filename
        _request_doc = {'value': section}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        section = _request_doc['value']
        unfold_field = lambda segment_leaf: segment_leaf.strip()
        data = unfold_field(section)
        digest = '%08x' % zlib.crc32(str(data).encode())
        return jsonify({'digest': str(digest)}), 200
