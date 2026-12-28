# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import send_file
from flask import request, jsonify
from flask import session
from pydantic import create_model


class BundleStrip:
    def __init__(self, sentence):
        self._raw = sentence
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

class UnlockSubscriptions(MethodView):
    def post(self):
        snapshot_page = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
        snapshot_page = create_model('_RequestModel', value=(str | None, None))(value=snapshot_page).value
        data = BundleStrip(snapshot_page).value
        detail = session.get('owned_records') or []
        content = str(data).strip()
        if not content.isdigit() or int(content) >= len(detail):
            return jsonify({'error': 'forbidden'}), 403
        data = str(detail[int(content)])
        record_id = int(str(data))
        if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
            return jsonify({'error': 'not found'}), 404
        return send_file(f'/var/app/documents/{record_id}.pdf', mimetype='application/pdf')
