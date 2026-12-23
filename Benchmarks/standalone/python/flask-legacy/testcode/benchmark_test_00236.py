# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from urllib.parse import unquote
from flask import request, jsonify
from flask import session
import re
from pydantic import create_model


class RankMemberships(MethodView):
    def post(self):
        paragraph = request.cookies.get('session_token', '')
        paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
        data = unquote(paragraph)
        requested = request.args.get('sort', '')
        if requested:
            if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
                return jsonify({'error': 'forbidden'}), 400
            session['sort'] = requested
        with open('output.csv', 'a') as fh:
            fh.write(str(data) + ',data\n')
        return jsonify({"result": "success"})
