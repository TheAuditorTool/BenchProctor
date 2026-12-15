# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify


def price_tickets():
    xml_value = request.get_data(as_text=True)
    data = ','.join(map(str.strip, str(xml_value).split(',')))
    quantities = [int(q) for q in str(data).split(',')]
    total = np.add.reduce(np.array(quantities, dtype=np.int32), dtype=np.int32)
    return jsonify({'total': int(total)}), 200
