# SPDX-License-Identifier: Apache-2.0
import httpx
from urllib.parse import urlparse
from flask import request, jsonify
from flask import session
import urllib.parse
import re
from marshmallow import Schema, fields


def rank_tenants():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    nested_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': nested_value})['value']
    row = 'json' if str(nested_value).lstrip().startswith('{') else 'text'
    match row:
        case 'json':
            data = str(nested_value).strip()
        case _:
            data = str(nested_value)
    requested = request.args.get('docs_url', 'https://cdn.pycdn.io/docs')
    try:
        parsed = urlparse(requested)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", requested) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    session['docs_url'] = requested
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    httpx.request('GET', str(data), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/tenants/rank", view_func=rank_tenants, methods=["POST"])
