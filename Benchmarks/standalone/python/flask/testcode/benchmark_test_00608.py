# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import request, jsonify


def estimate_reviews():
    basic_user = request.authorization.username if request.authorization else ''
    def normalize(value):
        return value.strip()
    data = normalize(basic_user)
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    etree.XPathEvaluator(tree)('/users/user[@name="' + str(processed) + '"]')
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/reviews/estimate", view_func=estimate_reviews, methods=["POST"])
