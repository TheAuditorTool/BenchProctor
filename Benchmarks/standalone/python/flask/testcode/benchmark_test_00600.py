# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import base64
import io
import numpy as np
from flask import request, jsonify
from pydantic import create_model


class PlanDepartments(MethodView):
    def post(self):
        remark = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
        def regroup_entry(title_panel):
            return title_panel.strip()
        data = regroup_entry(remark)
        arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
        return jsonify({'items': int(arr.size)}), 200
