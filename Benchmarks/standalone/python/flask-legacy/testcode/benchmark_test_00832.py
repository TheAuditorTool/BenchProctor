# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import request, jsonify


def lock_expenses():
    draft = request.args.get('id', '')
    data = '{}'.format(draft)
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/expenses/lock", view_func=lock_expenses, methods=["POST"])
