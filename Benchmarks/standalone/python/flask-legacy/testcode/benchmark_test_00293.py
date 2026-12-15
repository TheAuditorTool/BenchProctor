# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import request, jsonify


def create_estimates():
    accept_value = request.headers.get('Accept', '')
    data = '%s' % (accept_value,)
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/estimates/create", view_func=create_estimates, methods=["POST"])
