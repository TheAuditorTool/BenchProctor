# SPDX-License-Identifier: Apache-2.0
import sys
from flask import request, jsonify


def summarize_warehouses():
    tag_value = (request.form.getlist('tags') or [''])[0]
    data = ' '.join(str(tag_value).split())
    print('user action: ' + str(data), file=sys.stderr)
    return jsonify({"result": "success"})
