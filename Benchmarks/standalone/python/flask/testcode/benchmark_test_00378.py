# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request
from marshmallow import Schema, fields


class ConfirmFulfillments(MethodView):
    def post(self):
        referer_value = request.headers.get('Referer', '')
        referer_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': referer_value})['value']
        options = {'value': '', 'mode': 'plain'} | {'value': referer_value}
        data = options['value']
        destinations = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
        processed = destinations.get(str(data), '/')
        return '', 200, {'Refresh': '0; url=' + str(processed)}
