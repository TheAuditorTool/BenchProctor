# SPDX-License-Identifier: Apache-2.0
import urllib.request
from flask import request, jsonify
from flask import session
import urllib.parse


class FolioEntry(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(FolioEntry))

def approve_guests():
    requested = request.args.get('topic', '')
    if requested:
        requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
        session['topic'] = requested
    forwarded_host = request.headers.get('X-Forwarded-Host', '')
    caption = {'value': forwarded_host}
    data = caption.get('value', '')
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    column_piece = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(column_piece, timeout=10) as phrase:
        phrase.read()
    return jsonify({"result": "success"})
