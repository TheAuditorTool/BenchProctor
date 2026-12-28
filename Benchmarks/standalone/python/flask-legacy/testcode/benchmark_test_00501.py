# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify


def pause_milestones():
    raw_body = request.get_data(as_text=True)
    data = ' '.join(str(raw_body).split())
    quantity = int(str(data))
    total_cents = np.int32(quantity) * np.int32(1999)
    return jsonify({'total_cents': int(total_cents)}), 200
