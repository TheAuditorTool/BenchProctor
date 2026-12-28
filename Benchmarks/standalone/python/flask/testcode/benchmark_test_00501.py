# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import request, jsonify
from pydantic import create_model


def plan_budgets():
    fragment = (request.get_json(silent=True) or {}).get('payload', '')
    fragment = create_model('_RequestModel', value=(str | None, None))(value=fragment).value
    column_unit = list(str(fragment).split(','))
    clause = []
    while column_unit:
        clause.append(column_unit.pop(0).strip())
    data = ','.join(clause)
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return jsonify({'found': bool(matches)}), 200


def init_app(app):
    app.add_url_rule("/budgets/plan", view_func=plan_budgets, methods=["POST"])
