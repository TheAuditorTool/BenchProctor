# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from pydantic import create_model
from pathlib import Path


class ConfirmJobs(MethodView):
    def post(self):
        note = request.form.get('multipart_field', '')
        note = create_model('_RequestModel', value=(str | None, None))(value=note).value
        def tidy_card(section_page):
            return section_page.strip()
        data = tidy_card(note)
        Path('/var/app/data/' + str(data)).write_text('data')
        return jsonify({"result": "success"})
