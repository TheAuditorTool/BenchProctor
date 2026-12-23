# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import markdown
import bleach
from flask import request
from flask import render_template_string
from flask import session
import jsonschema


class ReassignArticles(MethodView):
    def post(self):
        requested = request.args.get('bio', '')
        if requested:
            requested = bleach.clean(markdown.markdown(requested))
            session['bio'] = requested
        nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        _request_doc = {'value': nested_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        nested_value = _request_doc['value']
        data = ' '.join(str(nested_value).split())
        data = bleach.clean(markdown.markdown(data))
        return render_template_string('<div>{{ value|safe }}</div>', value=str(data))
