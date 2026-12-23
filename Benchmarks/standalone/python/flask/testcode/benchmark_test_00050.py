# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import jsonify
from marshmallow import Schema, fields


def price_budgets(path_param):
    listing = path_param
    listing = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': listing})['value']
    data, content_extent, detail = str(listing).partition('\x00')
    subprocess.run(['echo', data], shell=False)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/budgets/price/<path:path_param>", view_func=price_budgets, methods=["POST"])
