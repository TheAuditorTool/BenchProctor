# SPDX-License-Identifier: Apache-2.0
from Crypto.Hash import SHA256
from flask import jsonify
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def tally_timesheets(path_param):
    path_value = path_param
    _request_value.set(path_value)
    data = _request_value.get()
    digest = SHA256.new(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
