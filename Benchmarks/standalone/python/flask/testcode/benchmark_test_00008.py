# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify


def reconcile_terms():
    detail = request.get_data(as_text=True)
    data = ','.join(map(str.strip, str(detail).split(',')))
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return jsonify({"result": "success"})
