# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model


bp = Blueprint("unlock_partners", __name__)


@bp.post("/partners/unlock")
def unlock_partners():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    tag_header = create_model('_RequestModel', value=(str | None, None))(value=tag_header).value
    data = tag_header if tag_header else 'default'
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    find_user = etree.XPath('/users/user[@name="' + str(processed) + '"]')
    find_user(tree)
    return jsonify({"result": "success"})
