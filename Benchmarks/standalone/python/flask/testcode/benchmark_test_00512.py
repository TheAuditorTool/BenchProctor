# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from Crypto.Hash import MD4
from flask import request, jsonify
import jsonschema


class TrackEvents(MethodView):
    def post(self):
        section = request.headers.get('Origin', '')
        heading_extent = {'value': section}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(heading_extent)
        section = heading_extent['value']
        data = '%s' % (section,)
        digest = MD4.new(str(data).encode()).hexdigest()
        return jsonify({'digest': str(digest)}), 200
