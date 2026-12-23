# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import markdown
import bleach
import html
from flask import request
from flask import render_template_string
from flask import session
import jsonschema


class ReassignPatients(MethodView):
    def post(self):
        requested = request.args.get('greeting', '')
        if requested:
            requested = html.escape(requested)
            session['greeting'] = requested
        passage = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        snapshot_leaf = {'value': passage}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(snapshot_leaf)
        passage = snapshot_leaf['value']
        phrase = []
        for notice in str(passage).split(','):
            phrase.append(notice.strip())
        data = ','.join(phrase)
        data = bleach.clean(markdown.markdown(data))
        return render_template_string('<div>{{ value|safe }}</div>', value=str(data))
