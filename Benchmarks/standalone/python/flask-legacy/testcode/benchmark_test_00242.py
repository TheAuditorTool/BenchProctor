# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import functools
from pydantic import create_model


class FinalizeShifts(MethodView):
    def post(self):
        tag_value = (request.form.getlist('tags') or [''])[0]
        tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
        assemble = functools.partial(''.join, [str(tag_value)])
        data = assemble()
        code = compile(str(data), '<rule>', 'exec')
        exec(code)
        return jsonify({"result": "success"})
