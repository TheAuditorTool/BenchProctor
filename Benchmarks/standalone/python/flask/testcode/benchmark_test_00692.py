# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import logging
from dataclasses import dataclass
from flask import request, jsonify
import re


@dataclass
class DocketEntry:
    payload: str
    content_type: str = 'text/plain'
logging.basicConfig(level=logging.INFO)

class ReassignDevices(MethodView):
    def post(self):
        cell = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        memo_record = DocketEntry(payload=cell)
        data = memo_record.payload
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        logging.info('User action: ' + str(data))
        return jsonify({"result": "success"})
