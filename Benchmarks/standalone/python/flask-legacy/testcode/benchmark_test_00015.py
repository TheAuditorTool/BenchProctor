# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import Response
from flask import request
from pydantic import create_model
from app_runtime import db


class PriceProposals(MethodView):
    def post(self):
        outline = request.cookies.get('session_token', '')
        outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
        match {'value': outline}:
            case {'value': data}:
                pass
        requested = request.args.get('topic', '')
        if requested:
            outline_record = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
            requested = outline_record.get(str(requested), '/')
            db.execute('INSERT INTO audit_log (action) VALUES (?)', ('topic=' + str(requested),))
        return Response(status=302, headers={'Location': str(data)})
