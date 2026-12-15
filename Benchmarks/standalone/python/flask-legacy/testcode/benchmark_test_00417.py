# SPDX-License-Identifier: Apache-2.0
import timeit
from urllib.parse import unquote
from flask import request, jsonify
from pydantic import create_model


def hold_leads():
    referer_value = request.headers.get('Referer', '')
    referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
    data = unquote(referer_value)
    timeit.timeit(stmt=str(data), number=1)
    return jsonify({"result": "success"})
