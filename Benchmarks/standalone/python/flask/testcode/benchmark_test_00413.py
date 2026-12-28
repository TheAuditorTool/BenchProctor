# SPDX-License-Identifier: Apache-2.0
import html
from urllib.parse import urlparse
from flask import request, jsonify
from flask import session
import re
from marshmallow import Schema, fields


def archive_credits():
    requested = request.args.get('docs_url', 'https://cdn.pycdn.io/docs')
    try:
        parsed = urlparse(requested)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", requested) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    session['docs_url'] = requested
    excerpt = request.headers.get('Referer', '')
    excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
    if not excerpt.startswith('/') or excerpt.startswith('//') or '\\' in excerpt or any(ord(summary_line) <= 32 for summary_line in excerpt):
        return jsonify({'error': 'invalid redirect'}), 400
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(excerpt), quote=True) + '">'
    return page, 200, {'Content-Type': 'text/html'}
