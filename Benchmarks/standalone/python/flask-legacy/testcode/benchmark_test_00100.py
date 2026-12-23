# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import re
from urllib.parse import unquote
from flask import request, jsonify
from flask import session
from pydantic import create_model


class DuplicateCollections(MethodView):
    def post(self):
        block = request.cookies.get('session_token', '')
        block = create_model('_RequestModel', value=(str | None, None))(value=block).value
        data = unquote(block)
        requested = request.args.get('sort', '')
        if requested:
            if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
                return jsonify({'error': 'forbidden'}), 400
            session['sort'] = requested
        if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        with open('output.csv', 'a') as fh:
            fh.write(str(data) + ',data\n')
        return jsonify({"result": "success"})
