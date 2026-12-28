# SPDX-License-Identifier: Apache-2.0
import os
import base64
from flask import request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


class VolumeStrip:
    def __init__(self, sheet):
        self._raw = sheet
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def track_positions():
    tile_sheet = request.form.get('multipart_field', '')
    tile_sheet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tile_sheet})['value']
    data = VolumeStrip(tile_sheet).value
    token = base64.urlsafe_b64encode(os.urandom(24)).decode()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
