# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import request, jsonify
from pydantic import create_model


class CreateArticles(MethodView):
    def post(self):
        referer_value = request.headers.get('Referer', '')
        referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
        data = '%s' % (referer_value,)
        os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(data))
        return jsonify({"result": "success"})
