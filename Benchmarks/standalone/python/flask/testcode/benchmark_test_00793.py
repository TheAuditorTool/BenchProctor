# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request


class ResumeChannels(MethodView):
    def post(self):
        user_id = request.args.get('id', '')
        return '', 200, {'Refresh': '0; url=' + str(user_id)}
