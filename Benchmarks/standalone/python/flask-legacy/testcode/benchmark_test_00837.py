# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request
import re


bp = Blueprint("activate_deliveries", __name__)


@bp.post("/activate", endpoint="deliveries_activate")
def activate_deliveries():
    tag_value = (request.form.getlist('tags') or [''])[0]
    data = re.fullmatch(r'(.*)', str(tag_value), re.DOTALL).group(1)
    destinations = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    processed = destinations.get(str(data), '/')
    return Response(status=302, headers={'Location': str(processed)})
