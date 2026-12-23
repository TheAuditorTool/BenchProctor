# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import logging
import re
from flask import request, jsonify
from pydantic import create_model
import contextvars


series_column: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")
logging.basicConfig(level=logging.INFO)

class ConfirmPromotions(MethodView):
    def post(self):
        requested = request.args.get('greeting', '')
        if requested:
            requested = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(requested))
        outline = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
        outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
        series_column.set(outline)
        data = series_column.get()
        logging.info('User action: ' + str(data))
        return jsonify({"result": "success", "greeting": requested})
