# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import Blueprint, jsonify
import re


bp = Blueprint("close_discounts", __name__)


@bp.post("/close/<path:path_param>", endpoint="discounts_close")
def close_discounts(path_param):
    path_value = path_param
    pending = list(str(path_value).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    etree.XPathEvaluator(tree)('/users/user[@name="' + str(processed) + '"]')
    return jsonify({"result": "success"})
