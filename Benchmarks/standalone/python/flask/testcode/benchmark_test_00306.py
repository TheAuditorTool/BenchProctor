# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from lxml import etree
from pydantic import create_model
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def batch_transfers():
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    _request_value.set(multipart_value)
    data = _request_value.get()
    _parser = etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)
    etree.fromstring(str(data).encode(), _parser)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/transfers/batch", view_func=batch_transfers, methods=["POST"])
