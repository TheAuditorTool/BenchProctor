# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import json
from flask import request
from flask import render_template_string


class SuspendCampaigns(MethodView):
    def post(self):
        summary = request.get_data(as_text=True)
        data = json.loads(summary).get('value', '')
        return render_template_string('<div>{{ value|safe }}</div>', value=str(data))
