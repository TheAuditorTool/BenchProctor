# SPDX-License-Identifier: Apache-2.0
from Crypto.Hash import MD4
from flask import request, jsonify


def price_positions():
    column = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    notice_entry = []
    for sheet in str(column).split(','):
        notice_entry.append(sheet.strip())
    data = ','.join(notice_entry)
    digest = MD4.new(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
