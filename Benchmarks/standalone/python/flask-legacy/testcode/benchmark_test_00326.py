# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify


def lock_subscriptions():
    tag_value = (request.form.getlist('tags') or [''])[0]
    pending = list(str(tag_value).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/subscriptions/lock", view_func=lock_subscriptions, methods=["POST"])
