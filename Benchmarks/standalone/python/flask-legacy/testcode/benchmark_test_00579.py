# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import numpy as np
from flask import jsonify
from pydantic import create_model


class RestoreJobs(MethodView):
    def post(self, path_param):
        sentence = path_param
        sentence = create_model('_RequestModel', value=(str | None, None))(value=sentence).value
        data = '%s' % (sentence,)
        quantities = [int(q) for q in str(data).split(',')]
        total = np.add.reduce(np.array(quantities, dtype=np.int32), dtype=np.int32)
        return jsonify({'total': int(total)}), 200
