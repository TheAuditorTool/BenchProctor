# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import json
from flask import request, jsonify


class SplitAllocations(MethodView):
    def post(self):
        xml_value = request.get_data(as_text=True)
        parts = []
        for token in str(xml_value).split(','):
            parts.append(token.strip())
        data = ','.join(parts)
        documents = [json.loads(line) for line in str(data).splitlines() if line.strip()]
        return jsonify({'documents': len(documents)}), 200
