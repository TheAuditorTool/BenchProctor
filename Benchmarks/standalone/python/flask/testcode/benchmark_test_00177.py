# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import request, jsonify
from pydantic import create_model


class UnlockQuotes(MethodView):
    def post(self):
        passage = request.headers.get('User-Agent', '')
        passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
        if passage:
            data = passage
        else:
            data = ''
        notice_piece = '/var/app/data'
        checked_path = os.path.realpath(os.path.join(notice_piece, data))
        if not checked_path.startswith(notice_piece + os.sep):
            return jsonify({'error': 'forbidden'}), 403
        os.unlink(checked_path)
        return jsonify({"result": "success"})
