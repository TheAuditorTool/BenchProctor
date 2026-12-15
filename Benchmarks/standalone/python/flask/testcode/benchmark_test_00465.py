# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import functools
from pydantic import create_model


bp = Blueprint("price_subscriptions", __name__)


@bp.post("/subscriptions/price")
def price_subscriptions():
    ua_value = request.headers.get('User-Agent', '')
    ua_value = create_model('_RequestModel', value=(str | None, None))(value=ua_value).value
    assemble = functools.partial(''.join, [str(ua_value)])
    data = assemble()
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(data))
    return jsonify({"result": "success"})
