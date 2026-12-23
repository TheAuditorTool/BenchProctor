# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request


bp = Blueprint("track_discounts", __name__)


@bp.post("/discounts/track")
def track_discounts():
    content = (request.headers.getlist('X-Tag') or [''])[0]
    data = f'{content!s}'
    return Response(status=302, headers={'Location': str(data)})
