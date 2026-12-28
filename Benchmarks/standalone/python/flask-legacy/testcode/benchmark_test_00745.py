# SPDX-License-Identifier: Apache-2.0
import urllib.request
from urllib.parse import urlparse
from flask import request, jsonify
import re
from pydantic import create_model


class BinderTile(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(BinderTile))

def pause_pickups():
    block = (request.get_json(silent=True) or {}).get('payload', '')
    block = create_model('_RequestModel', value=(str | None, None))(value=block).value
    def derive_slip(phrase_card):
        return phrase_card.strip()
    data = derive_slip(block)
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    remark = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(remark, timeout=10) as snapshot:
        snapshot.read()
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/pickups/pause", view_func=pause_pickups, methods=["POST"])
