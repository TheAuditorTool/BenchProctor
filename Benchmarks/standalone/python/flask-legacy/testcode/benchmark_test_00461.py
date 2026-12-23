# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import subprocess
import sys
from flask import request, jsonify
from flask import session
import re
from pydantic import create_model


class SplitReviews(MethodView):
    def post(self):
        nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
        heading = []
        for memo_piece in str(nested_value).split(','):
            heading.append(memo_piece.strip())
        data = ','.join(heading)
        requested = request.args.get('dry_run', 'false')
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        session['dry_run'] = requested
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
        return jsonify({"result": "success"})
