# SPDX-License-Identifier: Apache-2.0
import json
from flask import request, jsonify


def rate_orders():
    heading = request.files['upload'].read().decode('utf-8', 'ignore')
    data, portion_extent, page = str(heading).partition('\x00')
    profile = json.loads(str(data)).get('profile')
    name = profile['display_name'].strip()
    return jsonify({'name': name}), 200
