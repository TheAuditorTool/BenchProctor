# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import request, jsonify
import functools
from marshmallow import Schema, fields


def extend_assets():
    excerpt = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
    caption_field = functools.partial(''.join, [str(excerpt)])
    data = caption_field()
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200


def init_app(app):
    app.add_url_rule("/assets/extend", view_func=extend_assets, methods=["POST"])
