# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import urllib.request
from flask import request, jsonify
from app_runtime import db


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

class ResumeAgreements(MethodView):
    def post(self):
        stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:resume_agreements',)) or {'value': ''})['value']
        parts = []
        for token in str(stored_value).split(','):
            parts.append(token.strip())
        data = ','.join(parts)
        outbound = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
        with urllib.request.urlopen(outbound, timeout=10) as upstream:
            upstream.read()
        return jsonify({"result": "success"})


class StoreResumeAgreements(MethodView):
    def post(self):
        draft = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:resume_agreements', draft))
        return jsonify({'saved': True}), 200
