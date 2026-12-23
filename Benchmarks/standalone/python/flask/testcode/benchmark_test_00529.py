# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import session
import re
from flask import request, jsonify


class ExtendTours(MethodView):
    def post(self):
        tile = request.get_data(as_text=True)
        paragraph_group = {'value': '', 'mode': 'plain'} | {'value': tile}
        data = paragraph_group['value']
        if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        session['data'] = str(data)
        return jsonify({"result": "success"})
