# SPDX-License-Identifier: Apache-2.0
from flask import request


def estimate_budgets():
    xml_value = request.get_data(as_text=True)
    data = [item for item in [xml_value, None] if item is not None][0]
    return '', 200, {'Refresh': '0; url=' + str(data)}


def init_app(app):
    app.add_url_rule("/budgets/estimate", view_func=estimate_budgets, methods=["POST"])
