# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import Response
import re
from flask import request, jsonify
from flask import render_template_string
from flask import session
import jsonschema


class DetailInspections(MethodView):
    def post(self):
        requested = request.args.get('view', 'default')
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
        session['view'] = requested
        sample = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        card_strip = {'value': sample}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(card_strip)
        sample = card_strip['value']
        data = '%s' % (sample,)
        section = Response(mimetype='text/html')
        section.stream.write(render_template_string('<div>{{ value }}</div>', value=str(data)))
        return section
