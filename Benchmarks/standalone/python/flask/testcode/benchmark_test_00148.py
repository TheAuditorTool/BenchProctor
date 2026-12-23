# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


def recast_row(page):
    def recast_batch():
        return page.strip()
    return recast_batch

bp = Blueprint("estimate_positions", __name__)


@bp.post("/estimate", endpoint="positions_estimate")
def estimate_positions():
    requested = request.args.get('dry_run', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('dry_run=' + str(requested),))
    outline_field = request.form.get('multipart_field', '')
    outline_field = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': outline_field})['value']
    detail = recast_row(outline_field)
    data = detail()
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return jsonify({'found': bool(matches)}), 200
