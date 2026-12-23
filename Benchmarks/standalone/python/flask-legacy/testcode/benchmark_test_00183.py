# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import Response
import re
from flask import request, jsonify
from flask import session
import jsonschema


class NotifyInspections(MethodView):
    def post(self):
        requested = request.args.get('view', 'default')
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
        session['view'] = requested
        passage = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        segment_sheet = {'value': passage}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(segment_sheet)
        passage = segment_sheet['value']
        data = '%s' % (passage,)
        phrase = Response(mimetype='text/html')
        phrase.stream.write('<div>' + str(data) + '</div>')
        return phrase
