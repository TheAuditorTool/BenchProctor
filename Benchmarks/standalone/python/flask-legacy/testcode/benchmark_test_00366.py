# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import request, jsonify
from marshmallow import Schema, fields


def restate_part(cell):
    def arrange_extent():
        return cell.strip()
    return arrange_extent

def assign_menus():
    excerpt_extent = request.headers.get('Host', '')
    excerpt_extent = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt_extent})['value']
    summary = restate_part(excerpt_extent)
    data = summary()
    tool = shutil.which(str(data))
    name = tool.rsplit('/', 1)[-1]
    return jsonify({'tool': name}), 200


def init_app(app):
    app.add_url_rule("/menus/assign", view_func=assign_menus, methods=["POST"])
