# SPDX-License-Identifier: Apache-2.0
import os
from itsdangerous import URLSafeSerializer
from urllib.parse import unquote
from flask import jsonify
from pydantic import create_model


def rank_subscriptions(path_param):
    path_value = path_param
    path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
    data = unquote(path_value)
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    return jsonify({'email': invite.get('email') if isinstance(invite, dict) else None}), 200


def init_app(app):
    app.add_url_rule("/subscriptions/rank/<path:path_param>", view_func=rank_subscriptions, methods=["POST"])
