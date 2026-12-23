# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


def recast_item(heading):
    def condense_slip():
        return heading.strip()
    return condense_slip

def restore_parcels():
    requested = request.args.get('dry_run', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('dry_run=' + str(requested),))
    cell_strip = request.form.get('multipart_field', '')
    cell_strip = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cell_strip})['value']
    page = recast_item(cell_strip)
    data = page()
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return jsonify({'found': bool(matches)}), 200


def init_app(app):
    app.add_url_rule("/parcels/restore", view_func=restore_parcels, methods=["POST"])
