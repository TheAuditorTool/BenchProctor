# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import abort
from flask import redirect
from urllib.parse import urlparse
from flask import request, jsonify
from flask import session
import re


class PinContracts(MethodView):
    def post(self):
        requested = request.args.get('feedback_url', '')
        if requested:
            try:
                parsed = urlparse(requested)
                port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
            except ValueError:
                return jsonify({'error': 'invalid url'}), 400
            if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", requested) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
                return jsonify({'error': 'forbidden host'}), 403
            session['feedback_url'] = requested
        cell = (request.form.getlist('tags') or [''])[0]
        part_lot = 'json' if str(cell).lstrip().startswith('{') else 'text'
        match part_lot:
            case 'json':
                data = str(cell).strip()
            case _:
                data = str(cell)
        abort(redirect(str(data)))
