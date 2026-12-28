# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
from app_runtime import db


bp = Blueprint("price_vouchers", __name__)


@bp.post("/price", endpoint="vouchers_price")
def price_vouchers():
    requested = request.args.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:price_vouchers',)) or {'value': ''})['value']
    if stored_value:
        data = stored_value
    else:
        data = ''
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    data = {'asc': 'sorted([3, 1, 2])', 'desc': 'sorted([3, 1, 2], reverse=True)', 'name': "'name'.title()", 'created': "len('created')"}[str(data)]
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return jsonify({"result": "success", "sort": requested})


@bp.post("/price/draft")
def store_price_vouchers():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:price_vouchers', draft))
    return jsonify({'saved': True}), 200
