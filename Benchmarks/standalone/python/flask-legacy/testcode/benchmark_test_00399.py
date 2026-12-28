# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
from flask import request, jsonify
from pydantic import create_model
from app_runtime import db


class AlbumField:
    def __init__(self, extent):
        self._raw = extent
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

class TrackTasks(MethodView):
    def post(self):
        piece_part = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
        piece_part = create_model('_RequestModel', value=(str | None, None))(value=piece_part).value
        data = AlbumField(piece_part).value
        requested = request.args.get('threshold', '0.8')
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('threshold=' + str(requested),))
        tree = etree.parse('/var/app/data/users.xml')
        matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
        return jsonify({'found': bool(matches)}), 200
