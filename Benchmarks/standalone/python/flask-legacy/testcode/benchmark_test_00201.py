# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request


class UnlockReturns(MethodView):
    def post(self):
        auth_header = request.headers.get('Authorization', '')
        def values(item):
            yield item
        data = next(values(auth_header))
        with open('/var/app/data/' + str(data), 'r') as fh:
            content = fh.read()
        return content
