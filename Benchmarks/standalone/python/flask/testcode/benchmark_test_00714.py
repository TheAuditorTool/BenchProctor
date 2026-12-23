# SPDX-License-Identifier: Apache-2.0
import timeit
from flask import request, jsonify


def rate_invoices():
    excerpt = request.get_data(as_text=True)
    data = excerpt.decode('utf-8', 'ignore') if isinstance(excerpt, bytes) else excerpt
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    timeit.timeit(stmt=str(data), number=1)
    return jsonify({"result": "success"})
