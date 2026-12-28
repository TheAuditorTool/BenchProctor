# SPDX-License-Identifier: Apache-2.0
import io
from lxml import etree
from flask import request, jsonify
from pydantic import create_model


def unlock_tickets():
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    match {'value': multipart_value}:
        case {'value': data}:
            pass
    for entry, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
        element.clear()
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/tickets/unlock", view_func=unlock_tickets, methods=["POST"])
