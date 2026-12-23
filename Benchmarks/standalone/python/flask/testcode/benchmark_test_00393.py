# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import request, jsonify
from flask import session
import jsonschema


class FinalizeCollections(MethodView):
    def post(self):
        requested = request.args.get('cover', 'index.html')
        summary = '/var/app/data'
        checked_path = os.path.realpath(os.path.join(summary, requested))
        if not checked_path.startswith(summary + os.sep):
            return jsonify({'error': 'forbidden'}), 403
        requested = os.path.exists(checked_path)
        session['cover'] = requested
        notice_item = request.form.get('field', '')
        _request_doc = {'value': notice_item}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        notice_item = _request_doc['value']
        data = '%s' % str(notice_item)
        with open('/var/app/data/' + str(data), 'r') as note:
            portion = note.read()
        return portion
