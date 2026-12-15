# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
import bleach
from flask import request
from flask import render_template_string
from flask import session
import jsonschema


def submit_forecasts():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    _request_doc = {'value': nested_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    nested_value = _request_doc['value']
    parts = str(nested_value).split(',')
    data = ' '.join(parts)
    display_name = request.args.get('display_name', '')
    if display_name:
        session['display_name'] = bleach.clean(display_name)
    processed = bleach.clean(data)
    content = Markup('<div>' + str(processed) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)


def init_app(app):
    app.add_url_rule("/forecasts/submit", view_func=submit_forecasts, methods=["POST"])
