# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import csv
import re
from flask import request, jsonify
from pydantic import create_model


class SplitRatings(MethodView):
    def post(self):
        sample = (request.form.getlist('tags') or [''])[0]
        sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
        data = '%s' % str(sample)
        if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
            csv.writer(fh).writerow([str(data), 'active'])
        return jsonify({"result": "success"})
