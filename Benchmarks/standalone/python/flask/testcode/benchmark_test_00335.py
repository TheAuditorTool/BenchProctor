# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify


def pin_workorders():
    subject = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    data = str(subject).replace('\x00', '')
    tile_strip = str(data).split(',')
    count = np.int16(0)
    for page in tile_strip:
        count += np.int16(1)
    return jsonify({'count': int(count)}), 200
