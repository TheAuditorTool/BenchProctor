# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import zlib
from flask import request, jsonify
from pydantic import create_model


class SuspendLeads(MethodView):
    def post(self):
        tag_value = (request.form.getlist('tags') or [''])[0]
        tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
        data = '%s' % (tag_value,)
        digest = '%08x' % zlib.crc32(str(data).encode())
        return jsonify({'digest': str(digest)}), 200
