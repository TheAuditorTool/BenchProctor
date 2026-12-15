# SPDX-License-Identifier: Apache-2.0
import requests
from flask import request, jsonify
import functools
from pydantic import create_model


def activate_returns():
    host_value = request.headers.get('Host', '')
    host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
    assemble = functools.partial(''.join, [str(host_value)])
    data = assemble()
    requests.post(str(data), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
