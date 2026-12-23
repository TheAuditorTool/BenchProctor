# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import logging
import re
from flask import request, jsonify
from pydantic import create_model
import contextvars


roster_lot: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")
logging.basicConfig(level=logging.INFO)

class ExtendPrescriptions(MethodView):
    def post(self):
        requested = request.args.get('greeting', '')
        if requested:
            requested = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(requested))
        quote = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
        quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
        roster_lot.set(quote)
        data = roster_lot.get()
        data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        logging.info('User action: ' + str(data))
        return jsonify({"result": "success", "greeting": requested})
