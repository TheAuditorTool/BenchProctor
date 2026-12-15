# SPDX-License-Identifier: Apache-2.0
from Crypto.Hash import SHA256
from Crypto.Hash import HMAC
import os
from flask import jsonify


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def restore_teams(path_param):
    path_value = path_param
    data = RequestPayload(path_value).value
    digest = HMAC.new(os.environ['DIGEST_KEY'].encode(), msg=str(data).encode(), digestmod=SHA256).hexdigest()
    return jsonify({'digest': str(digest)}), 200


def init_app(app):
    app.add_url_rule("/teams/restore/<path:path_param>", view_func=restore_teams, methods=["POST"])
