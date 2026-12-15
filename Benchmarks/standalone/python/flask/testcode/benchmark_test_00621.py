# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from pydantic import create_model
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def update_accounts():
    xml_value = request.get_data(as_text=True)
    xml_value = create_model('_RequestModel', value=(str | None, None))(value=xml_value).value
    _request_value.set(xml_value)
    data = _request_value.get()
    eval(str(data))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/accounts/update", view_func=update_accounts, methods=["POST"])
