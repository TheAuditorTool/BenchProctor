# SPDX-License-Identifier: Apache-2.0
import zlib
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("price_coupons", __name__)


@bp.post("/price", endpoint="coupons_price")
def price_coupons():
    title = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:price_coupons',)) or {'value': ''})['value']
    data = '%s' % (title,)
    digest = '%08x' % zlib.crc32(str(data).encode())
    return jsonify({'digest': str(digest)}), 200


@bp.post("/price/draft")
def store_price_coupons():
    extent_strip = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:price_coupons', extent_strip))
    return jsonify({'saved': True}), 200
