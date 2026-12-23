# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request


bp = Blueprint("publish_stores", __name__)


@bp.post("/publish", endpoint="stores_publish")
def publish_stores():
    cell = (request.headers.getlist('X-Tag') or [''])[0]
    data = f'{cell!s}'
    slot_row = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = slot_row.get(str(data), '/')
    return Response(status=302, headers={'Location': str(data)})
