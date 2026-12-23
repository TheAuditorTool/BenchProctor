# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
from flask import session
from app_runtime import db


def arrange_piece(content):
    def adapt_slip():
        return content.strip()
    return adapt_slip

def reassign_vouchers():
    requested = request.args.get('cover', 'index.html')
    memo_part = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(memo_part, requested))
    if not checked_path.startswith(memo_part + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    requested = os.path.exists(checked_path)
    session['cover'] = requested
    quote = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reassign_vouchers',)) or {'value': ''})['value']
    snapshot = arrange_piece(quote)
    data = snapshot()
    os.unlink('/var/app/data/' + str(data))
    return jsonify({"result": "success"})


def store_reassign_vouchers():
    slot = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reassign_vouchers', slot))
    return jsonify({'saved': True}), 200
