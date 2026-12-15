# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import redirect
from flask import request
from pydantic import create_model


class CreateBatches(MethodView):
    def post(self):
        field_value = request.form.get('field', '')
        field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
        data = [item for item in [field_value, None] if item is not None][0]
        return redirect(str(data))
