# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request
from pydantic import create_model


bp = Blueprint("hold_locations", __name__)


@bp.post("/locations/hold")
def hold_locations():
    accept_value = request.headers.get('Accept', '')
    accept_value = create_model('_RequestModel', value=(str | None, None))(value=accept_value).value
    options = {'value': '', 'mode': 'plain'} | {'value': accept_value}
    data = options['value']
    return Response(status=302, headers={'Location': str(data)})
