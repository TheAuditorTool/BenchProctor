# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request
from flask import session
import bleach


bp = Blueprint("settle_orders", __name__)


@bp.post("/orders/settle")
def settle_orders():
    tag_value = (request.form.getlist('tags') or [''])[0]
    data = tag_value if tag_value else 'default'
    display_name = request.args.get('display_name', '')
    if display_name:
        session['display_name'] = bleach.clean(display_name)
    return Response('<div>' + str(data) + '</div>', mimetype='text/html')
