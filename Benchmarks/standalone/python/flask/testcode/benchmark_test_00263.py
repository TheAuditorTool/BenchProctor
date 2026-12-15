# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("reschedule_branches", __name__)


@bp.post("/branches/reschedule")
def reschedule_branches():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    nested_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': nested_value})['value']
    parts = str(nested_value).split(',')
    data = ' '.join(parts)
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    find_user(tree)
    return jsonify({"result": "success"})
