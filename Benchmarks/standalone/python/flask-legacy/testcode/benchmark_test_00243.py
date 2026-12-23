# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import shutil
from flask import request, jsonify
import contextvars


theme_piece: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class ShowCarts(MethodView):
    def post(self):
        section = request.get_data(as_text=True)
        theme_piece.set(section)
        data = theme_piece.get()
        tool = shutil.which(str(data))
        name = tool.rsplit('/', 1)[-1]
        return jsonify({'tool': name}), 200
