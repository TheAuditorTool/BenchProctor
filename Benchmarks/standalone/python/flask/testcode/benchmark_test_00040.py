# SPDX-License-Identifier: Apache-2.0
import timeit
from flask import request, jsonify


def show_returns():
    block = request.get_data(as_text=True)
    data = block.decode('utf-8', 'ignore') if isinstance(block, bytes) else block
    timeit.timeit(stmt=str(data), number=1)
    return jsonify({"result": "success"})
