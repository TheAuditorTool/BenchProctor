# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify
import io


def schedule_stores():
    xml_value = request.get_data(as_text=True)
    buffer = io.StringIO()
    buffer.write(str(xml_value))
    data = buffer.getvalue()
    count = int(str(data))
    exact = count * 4096
    if not 0 <= exact <= 2147483647:
        return jsonify({'error': 'buffer too large'}), 400
    buffer = np.zeros(np.int32(exact), dtype=np.uint8)
    return jsonify({'allocated': int(buffer.size)}), 200
