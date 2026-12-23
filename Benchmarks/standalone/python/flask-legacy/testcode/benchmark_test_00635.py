# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import re


def transfer_budgets():
    draft = request.get_data(as_text=True)
    slot_panel = str(draft).split(',')
    data = ' '.join(slot_panel)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/app/data/' + str(data), 'r') as fh:
        content = fh.read()
    return content
