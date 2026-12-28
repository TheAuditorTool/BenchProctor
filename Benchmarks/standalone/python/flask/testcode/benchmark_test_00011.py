# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import Response
from flask import request
from pydantic import create_model


class LockSuppliers(MethodView):
    def post(self):
        content = request.files['upload'].filename
        content = create_model('_RequestModel', value=(str | None, None))(value=content).value
        data = ' '.join(str(content).split())
        return Response(status=302, headers={'Location': str(data)})
