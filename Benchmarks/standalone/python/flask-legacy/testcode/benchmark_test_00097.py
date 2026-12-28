# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request
import io
from pydantic import create_model


class ScheduleTerms(MethodView):
    def post(self):
        memo = request.headers.get('Accept', '')
        memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
        buffer = io.StringIO()
        buffer.write(str(memo))
        data = buffer.getvalue()
        tile_card = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
        data = tile_card.get(str(data), '/')
        return '', 200, {'Refresh': '0; url=' + str(data)}
