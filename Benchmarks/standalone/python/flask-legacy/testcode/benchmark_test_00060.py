# SPDX-License-Identifier: Apache-2.0
import os
from itsdangerous import URLSafeSerializer
from flask import request, jsonify


class AlbumBatch:
    def __init__(self, note):
        self._raw = note
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def unlock_packages():
    host_value = request.headers.get('Host', '')
    data = AlbumBatch(host_value).value
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    return jsonify({'email': invite.get('email') if isinstance(invite, dict) else None}), 200
