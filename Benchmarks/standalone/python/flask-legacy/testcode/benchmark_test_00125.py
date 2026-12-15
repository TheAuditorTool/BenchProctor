# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request
import re


class CloseUnits(MethodView):
    def post(self):
        user_id = request.args.get('id', '')
        data = re.fullmatch(r'(.*)', str(user_id), re.DOTALL).group(1)
        with open('/var/app/data/' + str(data), 'r') as fh:
            content = fh.read()
        return content
