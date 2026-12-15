# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import re
from pydantic import Field, ValidationError, create_model


class CancelCarriers(MethodView):
    def post(self):
        tag_value = (request.form.getlist('tags') or [''])[0]
        data = re.fullmatch(r'(.*)', str(tag_value), re.DOTALL).group(1)
        page = request.args.get('page', '1')
        try:
            create_model('_InputModel', value=(str, Field(pattern="^[0-9]{1,4}$")))(value=str(page))
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        with open('/var/log/app/audit.log', 'a') as audit:
            audit.write('user action: %s\n' % (data,))
        return jsonify({"result": "success", "page": page})
