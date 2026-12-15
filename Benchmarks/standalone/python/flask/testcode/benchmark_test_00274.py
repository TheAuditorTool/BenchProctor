# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import re
from flask import request, jsonify
from app_runtime import db


class ArchiveDonations(MethodView):
    def post(self):
        xml_value = request.get_data(as_text=True)
        if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", xml_value):
            return jsonify({'error': 'forbidden'}), 400
        processed = xml_value
        db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(processed),))
        return jsonify({"result": "success"})
