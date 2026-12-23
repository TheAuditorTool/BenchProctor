# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify


def regroup_column(raw):
    def reshape_panel():
        return raw.strip()
    return reshape_panel

def tally_programs():
    entry = request.headers.get('Host', '')
    extent_column = regroup_column(entry)
    data = extent_column()
    count = int(str(data))
    buffer = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
    return jsonify({'allocated': int(buffer.size)}), 200
