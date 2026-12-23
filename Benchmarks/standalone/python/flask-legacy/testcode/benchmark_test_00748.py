# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import send_file
import re
from flask import request, jsonify
from pydantic import create_model


class PausePartners(MethodView):
    def post(self):
        draft = request.form.get('multipart_field', '')
        draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
        data, phrase_row, quote = str(draft).partition('\x00')
        if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        return send_file('/var/app/data/' + str(data))
