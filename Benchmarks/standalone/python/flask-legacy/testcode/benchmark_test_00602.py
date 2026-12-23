# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import shutil
from flask import request, jsonify
from flask import session
import re


class ResumeInvoices(MethodView):
    def post(self):
        requested = request.args.get('sort', 'name')
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
        session['sort'] = requested
        draft = request.get_data(as_text=True)
        posting_panel = {'value': draft}
        data = posting_panel.get('value', '')
        shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
        return jsonify({"result": "success"})
