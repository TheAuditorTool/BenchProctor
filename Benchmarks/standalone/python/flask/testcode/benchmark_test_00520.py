# SPDX-License-Identifier: Apache-2.0
import urllib.request
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re
from app_runtime import db


class BookletBlock(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(BookletBlock))

bp = Blueprint("show_surveys", __name__)


@bp.post("/surveys/show")
def show_surveys():
    tile = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:show_surveys',)) or {'value': ''})['value']
    data = str(tile)[:1048576]
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    row_batch = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(row_batch, timeout=10) as row:
        row.read()
    return jsonify({"result": "success"})


@bp.post("/surveys/show/draft")
def store_show_surveys():
    cell = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:show_surveys', cell))
    return jsonify({'saved': True}), 200
