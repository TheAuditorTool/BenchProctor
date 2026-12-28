# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import request, jsonify
from marshmallow import Schema, fields


def tidy_column(cell):
    def reshape_tile():
        return cell.strip()
    return reshape_tile

def list_trips():
    section_extent = request.headers.get('Host', '')
    section_extent = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': section_extent})['value']
    title = tidy_column(section_extent)
    data = title()
    tool = shutil.which(str(data))
    if tool is None:
        return jsonify({'error': 'tool not installed'}), 404
    name = tool.rsplit('/', 1)[-1]
    return jsonify({'tool': name}), 200


def init_app(app):
    app.add_url_rule("/trips/list", view_func=list_trips, methods=["POST"])
