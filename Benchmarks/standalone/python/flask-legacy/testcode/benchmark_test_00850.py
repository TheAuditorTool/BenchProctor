# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import current_app
from flask import request, jsonify
import re
from pydantic import create_model


class AssignPartners(MethodView):
    def post(self):
        referer_value = request.headers.get('Referer', '')
        referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
        data = re.fullmatch(r'(.*)', str(referer_value), re.DOTALL).group(1)
        current_app.config['ACTIVE_TENANT'] = str(data)
        return jsonify({"result": "success"})
