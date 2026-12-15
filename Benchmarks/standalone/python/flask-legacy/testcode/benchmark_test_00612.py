# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from pydantic import create_model


class PauseVehicles(MethodView):
    def post(self):
        tag_value = (request.form.getlist('tags') or [''])[0]
        tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
        match {'value': tag_value}:
            case {'value': data}:
                pass
        try:
            _coerced = float(data)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
        processed = _coerced
        exec(str(processed))
        return jsonify({"result": "success"})
