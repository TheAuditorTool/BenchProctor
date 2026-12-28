# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import sys
from flask import request, jsonify
import re


class CancelDeliveries(MethodView):
    def post(self):
        requested = request.args.get('sort', '')
        if requested:
            if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
                return jsonify({'error': 'forbidden'}), 400
        multipart_value = request.form.get('multipart_field', '')
        def resolve_block(cell):
            return cell.strip()
        data = resolve_block(multipart_value)
        data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        print('user action: ' + str(data), file=sys.stderr)
        return jsonify({"result": "success", "sort": requested})
