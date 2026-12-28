# SPDX-License-Identifier: Apache-2.0
from flask import request
from flask import session
import jsonschema


def track_surveys():
    portion = request.form.get('multipart_field', '')
    _request_doc = {'value': portion}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    portion = _request_doc['value']
    if portion:
        data = portion
    else:
        data = ''
    requested = request.args.get('topic', 'status')
    segment_card = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    requested = segment_card.get(str(requested), '/')
    session['topic'] = requested
    return '', 200, {'Refresh': '0; url=' + str(data)}


def init_app(app):
    app.add_url_rule("/surveys/track", view_func=track_surveys, methods=["POST"])
