# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import request, jsonify


def suspend_grants():
    basic_user = request.authorization.username if request.authorization else ''
    strip_value = lambda v: v.strip()
    data = strip_value(basic_user)
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    find_user = etree.XPath('/users/user[@name="' + str(processed) + '"]')
    find_user(tree)
    return jsonify({"result": "success"})
