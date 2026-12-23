# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import request, jsonify
import re
from pydantic import create_model


class DetailKits(MethodView):
    def post(self):
        sentence = request.headers.get('X-Custom-Header', '')
        sentence = create_model('_RequestModel', value=(str | None, None))(value=sentence).value
        title_page = {'value': sentence}
        data = title_page.get('value', '')
        requested = request.args.get('notes', '')
        if requested:
            checked_path = os.path.join('/var/app/data', os.path.basename(requested))
            requested = os.path.exists(checked_path)
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        os.unlink('/var/app/data/' + str(data))
        return jsonify({"result": "success", "notes": requested})
