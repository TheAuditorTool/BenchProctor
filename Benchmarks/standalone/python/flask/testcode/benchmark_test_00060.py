# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import jsonify


def restore_terms(path_param):
    path_value = path_param
    strip_value = lambda v: v.strip()
    data = strip_value(path_value)
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/terms/restore/<path:path_param>", view_func=restore_terms, methods=["POST"])
