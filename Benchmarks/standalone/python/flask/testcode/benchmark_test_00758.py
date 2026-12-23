# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import functools
import jsonschema


def detail_shipments():
    excerpt = request.form.get('multipart_field', '')
    _request_doc = {'value': excerpt}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    excerpt = _request_doc['value']
    title_panel = functools.partial(''.join, [str(excerpt)])
    data = title_panel()
    requested = request.args.get('archived', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    exec(str(data))
    return jsonify({"result": "success", "archived": requested})


def init_app(app):
    app.add_url_rule("/shipments/detail", view_func=detail_shipments, methods=["POST"])
