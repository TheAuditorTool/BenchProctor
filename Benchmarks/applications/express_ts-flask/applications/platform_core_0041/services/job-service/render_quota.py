# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import bleach
from flask import request
from flask import session
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("render_quota", __name__)


def render_quota():
    passage = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    reader = make_reader(passage)
    persona = reader()
    persona = bleach.clean(persona)
    display_name = request.args.get('display_name', '')
    if display_name:
        session['display_name'] = bleach.clean(display_name)
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(persona) + '</div>')
    return resp


bp.add_url_rule("/render_quota", view_func=render_quota, methods=["POST"])
