# SPDX-License-Identifier: Apache-2.0
from flask import Response
import markdown
import bleach
from flask import request
from flask import session
import jsonschema


def reserve_ratings():
    field_value = request.form.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    data = '%s' % str(field_value)
    about_text = request.args.get('about_text', '')
    if about_text:
        session['about_html'] = bleach.clean(markdown.markdown(about_text))
    processed = bleach.clean(markdown.markdown(data))
    return Response('<div>' + str(processed) + '</div>', mimetype='text/html')


def init_app(app):
    app.add_url_rule("/ratings/reserve", view_func=reserve_ratings, methods=["POST"])
