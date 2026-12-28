# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import numpy as np
from flask import request, jsonify


class RankTenants(MethodView):
    def post(self):
        title = request.headers.get('Host', '')
        match {'value': title}:
            case {'value': data}:
                pass
        quantities = [int(q) for q in str(data).split(',')]
        total = np.add.reduce(np.array(quantities, dtype=np.int32), dtype=np.int32)
        return jsonify({'total': int(total)}), 200
