# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import abort
from flask import redirect
from flask import request
from pydantic import create_model


class TrackPatients(MethodView):
    def post(self):
        field_value = request.form.get('field', '')
        field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
        data = field_value if field_value else 'default'
        abort(redirect(str(data)))
