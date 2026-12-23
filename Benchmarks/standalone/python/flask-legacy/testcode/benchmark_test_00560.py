# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


class ReserveSubscriptions(MethodView):
    def post(self):
        user_id = request.args.get('id', '')
        user_id = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': user_id})['value']
        row = []
        for block_part in str(user_id).split(','):
            row.append(block_part.strip())
        data = ','.join(row)
        requested = request.args.get('expand', 'true')
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('expand=' + str(requested),))
        tree = etree.parse('/var/app/data/users.xml')
        find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
        matches = find_user(tree)
        return jsonify({'found': bool(matches)}), 200
