# SPDX-License-Identifier: Apache-2.0
import re
from flask import request, jsonify


def reserve_periods():
    xml_value = request.get_data(as_text=True)
    data = '%s' % str(xml_value)
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    if match is None:
        return jsonify({'error': 'not an email address'}), 400
    domain = match.group(1)
    return jsonify({'domain': domain}), 200
