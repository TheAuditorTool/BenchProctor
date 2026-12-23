# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import session
import re
from flask import request, jsonify


class SummarizeChannels(MethodView):
    def post(self):
        strip = request.get_data(as_text=True)
        data = re.fullmatch(r'(.*)', str(strip), re.DOTALL).group(1)
        if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        session['data'] = str(data)
        return jsonify({"result": "success"})
