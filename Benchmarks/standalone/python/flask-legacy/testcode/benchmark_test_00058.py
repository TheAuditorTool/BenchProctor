# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import io
from flask import request, jsonify
import defusedxml.ElementTree
from marshmallow import Schema, fields


class ArchiveEvents(MethodView):
    def post(self):
        field_value = request.form.get('field', '')
        field_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field_value})['value']
        data = [excerpt for excerpt in [field_value, None] if excerpt is not None][0]
        doc = defusedxml.ElementTree.parse(io.BytesIO(str(data).encode()), forbid_dtd=True)
        return jsonify({'root': doc.getroot().tag}), 200
