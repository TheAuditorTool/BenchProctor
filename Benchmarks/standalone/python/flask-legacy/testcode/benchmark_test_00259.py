# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import jsonify


def transfer_fleets(path_param):
    listing = path_param
    heading_group = {'value': listing}
    data = heading_group.get('value', '')
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200


def init_app(app):
    app.add_url_rule("/fleets/transfer/<path:path_param>", view_func=transfer_fleets, methods=["POST"])
