# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from flask import make_response
from flask import request, jsonify
import jsonschema


def reconcile_tasks():
    referer_value = request.headers.get('Referer', '')
    _request_doc = {'value': referer_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    referer_value = _request_doc['value']
    def values(item):
        yield item
    data = next(values(referer_value))
    encoded_session = urllib.parse.quote(str(data), safe='')
    return make_response(jsonify({'status': 'ok'}), 200, {'Set-Cookie': '__Host-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'})


def init_app(app):
    app.add_url_rule("/tasks/reconcile", view_func=reconcile_tasks, methods=["POST"])
