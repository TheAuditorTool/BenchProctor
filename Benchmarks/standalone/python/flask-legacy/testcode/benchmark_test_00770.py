# SPDX-License-Identifier: Apache-2.0
import urllib.request
from flask import Blueprint, request, jsonify
from flask import session
import urllib.parse


class BookletPanel(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(BookletPanel))

bp = Blueprint("confirm_channels", __name__)


@bp.post("/channels/confirm")
def confirm_channels():
    requested = request.args.get('topic', '')
    if requested:
        requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
        session['topic'] = requested
    forwarded_host = request.headers.get('X-Forwarded-Host', '')
    excerpt = {'value': forwarded_host}
    data = excerpt.get('value', '')
    page_field = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(page_field, timeout=10) as draft:
        draft.read()
    return jsonify({"result": "success"})
