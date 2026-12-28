# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import jsonify
import ctypes
from pydantic import create_model


class TallyContracts(MethodView):
    def post(self, path_param):
        excerpt = path_param
        excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
        data = '{}'.format(excerpt)
        requested = int(str(data))
        text_batch = ctypes.c_int32(requested + 1).value
        return jsonify({'wrapped': text_batch}), 200
