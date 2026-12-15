# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import redirect
from flask import request


class AssignBadges(MethodView):
    def post(self):
        user_id = request.args.get('id', '')
        data = str(user_id)[:1048576]
        destinations = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
        processed = destinations.get(str(data), '/')
        return redirect(str(processed))
