# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import request, jsonify
from pydantic import create_model


def restore_rewards():
    forwarded_host = request.headers.get('X-Forwarded-Host', '')
    forwarded_host = create_model('_RequestModel', value=(str | None, None))(value=forwarded_host).value
    def normalize(value):
        return value.strip()
    data = normalize(forwarded_host)
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/rewards/restore", view_func=restore_rewards, methods=["POST"])
