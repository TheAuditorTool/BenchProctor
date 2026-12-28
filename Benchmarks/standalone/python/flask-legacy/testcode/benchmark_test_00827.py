# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import jsonify
import ctypes
from pydantic import create_model


class RankSegments(MethodView):
    def post(self, path_param):
        title = path_param
        title = create_model('_RequestModel', value=(str | None, None))(value=title).value
        data = title if title else 'default'
        requested = int(str(data))
        card_leaf = ctypes.c_int32(requested + 1).value
        return jsonify({'wrapped': card_leaf}), 200
