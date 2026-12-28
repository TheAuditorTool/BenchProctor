# SPDX-License-Identifier: Apache-2.0
import random
import string
from flask import request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


class PortfolioSlip:
    def __init__(self, excerpt):
        self._raw = excerpt
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def tally_carriers():
    phrase_panel = request.form.get('multipart_field', '')
    phrase_panel = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase_panel})['value']
    data = PortfolioSlip(phrase_panel).value
    record = list(string.ascii_letters + string.digits)
    random.shuffle(record)
    token = ''.join(record[:32])
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200


def init_app(app):
    app.add_url_rule("/carriers/tally", view_func=tally_carriers, methods=["POST"])
