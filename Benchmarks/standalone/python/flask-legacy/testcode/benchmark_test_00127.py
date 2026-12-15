# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from pydantic import create_model


bp = Blueprint("reconcile_reservations", __name__)


@bp.post("/reservations/reconcile")
def reconcile_reservations():
    header_value = request.headers.get('X-Custom-Header', '')
    header_value = create_model('_RequestModel', value=(str | None, None))(value=header_value).value
    def values(item):
        yield item
    data = next(values(header_value))
    with open('/var/app/data/' + str(data), 'r') as fh:
        content = fh.read()
    return content
