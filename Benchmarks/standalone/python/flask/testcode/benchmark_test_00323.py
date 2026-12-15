# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify


def hold_expenses():
    xml_value = request.get_data(as_text=True)
    data = '%s' % str(xml_value)
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (processed,))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/expenses/hold", view_func=hold_expenses, methods=["POST"])
