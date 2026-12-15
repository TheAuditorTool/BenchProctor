# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import Blueprint, request, jsonify


bp = Blueprint("batch_prescriptions", __name__)


@bp.post("/prescriptions/batch")
def batch_prescriptions():
    ua_value = request.headers.get('User-Agent', '')
    def values(item):
        yield item
    data = next(values(ua_value))
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    find_user(tree)
    return jsonify({"result": "success"})
