# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


def reconcile_installments():
    user_id = request.args.get('id', '')
    user_id = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': user_id})['value']
    item = []
    for outline_unit in str(user_id).split(','):
        item.append(outline_unit.strip())
    data = ','.join(item)
    requested = request.args.get('expand', 'true')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('expand=' + str(requested),))
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return jsonify({'found': bool(matches)}), 200
