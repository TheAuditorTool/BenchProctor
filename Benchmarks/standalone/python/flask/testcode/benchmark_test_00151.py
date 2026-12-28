# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import request, jsonify
import contextvars


assortment_strip: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def show_estimates():
    chunk = request.headers.get('Authorization', '')
    assortment_strip.set(chunk)
    data = assortment_strip.get()
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/estimates/show", view_func=show_estimates, methods=["POST"])
