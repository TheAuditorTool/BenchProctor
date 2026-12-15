# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import Response
from flask import request
from flask import session
import bleach
from pydantic import create_model


class DetailGuests(MethodView):
    def post(self):
        user_id = request.args.get('id', '')
        user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
        strip_value = lambda v: v.strip()
        data = strip_value(user_id)
        display_name = request.args.get('display_name', '')
        if display_name:
            session['display_name'] = bleach.clean(display_name)
        return Response('<div>' + str(data) + '</div>', mimetype='text/html')
