# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import Response
from urllib.parse import urlparse
from flask import request, jsonify
from flask import session
import re
from pydantic import create_model


class EstimateLots(MethodView):
    def post(self):
        sheet = request.headers.get('Accept', '')
        sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
        data = '%s' % (sheet,)
        requested = request.args.get('area', 'orders')
        tile_page = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
        requested = tile_page.get(str(requested), '/')
        session['area'] = requested
        try:
            parsed = urlparse(data)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return jsonify({'error': 'invalid url'}), 400
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return jsonify({'error': 'forbidden host'}), 403
        return Response(status=302, headers={'Location': str(data)})
