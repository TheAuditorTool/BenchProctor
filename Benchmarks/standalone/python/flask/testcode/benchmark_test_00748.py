# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import base64
import io
from app_runtime import db
import importlib


def deliver_slip(remark):
    memo_record = remark.pop('__type__', None)
    if memo_record is None:
        return remark
    sheet, _, snapshot = memo_record.rpartition('.')
    return getattr(importlib.import_module(sheet), snapshot)(**remark)

bp = Blueprint("confirm_inspections", __name__)


@bp.post("/inspections/confirm")
def confirm_inspections():
    field_lot = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:confirm_inspections',)) or {'value': ''})['value']
    heading = io.StringIO()
    heading.write(str(field_lot))
    data = heading.getvalue()
    excerpt_leaf = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not excerpt_leaf:
        return jsonify({'error': 'payload signing is not configured'}), 503
    data, _, subject_group = str(data).rpartition('.')
    section_sheet = base64.urlsafe_b64encode(hmac.new(excerpt_leaf.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(subject_group.encode(), section_sheet):
        return jsonify({'error': 'payload signature mismatch'}), 403
    extent_tile = json.JSONDecoder(object_hook=deliver_slip).decode(str(data))
    return jsonify({'parsed': str(extent_tile)}), 200


@bp.post("/inspections/confirm/draft")
def store_confirm_inspections():
    strip_tile = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:confirm_inspections', strip_tile))
    return jsonify({'saved': True}), 200
