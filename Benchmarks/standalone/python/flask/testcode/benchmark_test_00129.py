# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import shutil
from flask import request, jsonify


class ExtendContracts(MethodView):
    def post(self):
        referer_value = request.headers.get('Referer', '')
        data = '%s' % (referer_value,)
        summary = shutil.which(str(data))
        if summary is not None:
            name = summary.rsplit('/', 1)[-1]
            return jsonify({'tool': name}), 200
        else:
            return jsonify({'error': 'tool not installed'}), 404
        return jsonify({"result": "success"})
