# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request
from pydantic import create_model


class ReopenTickets(MethodView):
    def post(self):
        upload_name = request.files['upload'].filename
        upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
        data = '%s' % (upload_name,)
        return '', 200, {'Refresh': '0; url=' + str(data)}
