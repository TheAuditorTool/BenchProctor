# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import csv
import re
from flask import request, jsonify
import io
from pydantic import create_model


class TallyTerms(MethodView):
    def post(self):
        fragment = (request.form.getlist('tags') or [''])[0]
        fragment = create_model('_RequestModel', value=(str | None, None))(value=fragment).value
        summary_field = io.StringIO()
        summary_field.write(str(fragment))
        data = summary_field.getvalue()
        if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
            csv.writer(fh).writerow([str(data), 'active'])
        return jsonify({"result": "success"})
