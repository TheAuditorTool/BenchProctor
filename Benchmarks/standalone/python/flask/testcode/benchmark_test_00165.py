# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import re
from pydantic import create_model


def reserve_invoices():
    extent = (request.form.getlist('tags') or [''])[0]
    extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
    data = ' '.join(str(extent).split())
    requested = request.args.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return jsonify({"result": "success", "order_by": requested})
