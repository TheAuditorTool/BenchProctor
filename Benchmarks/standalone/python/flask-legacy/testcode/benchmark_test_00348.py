# SPDX-License-Identifier: Apache-2.0
from flask import Response
from flask import request
from flask import session
from pydantic import create_model


def update_bids():
    card = request.headers.get('Accept', '')
    card = create_model('_RequestModel', value=(str | None, None))(value=card).value
    data = '%s' % (card,)
    requested = request.args.get('area', 'orders')
    snapshot_panel = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    requested = snapshot_panel.get(str(requested), '/')
    session['area'] = requested
    return Response(status=302, headers={'Location': str(data)})


def init_app(app):
    app.add_url_rule("/bids/update", view_func=update_bids, methods=["POST"])
