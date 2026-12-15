# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import redirect
from flask import request
from pydantic import create_model


class BatchBids(MethodView):
    def post(self):
        forwarded_host = request.headers.get('X-Forwarded-Host', '')
        forwarded_host = create_model('_RequestModel', value=(str | None, None))(value=forwarded_host).value
        def values(item):
            yield item
        data = next(values(forwarded_host))
        return redirect(str(data))
