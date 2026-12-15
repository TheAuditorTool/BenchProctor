# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from marshmallow import Schema, fields
from app_runtime import db


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("finalize_batches", __name__)


@bp.post("/finalize", endpoint="batches_finalize")
def finalize_batches():
    upload_name = request.files['upload'].filename
    upload_name = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_name})['value']
    reader = make_reader(upload_name)
    data = reader()
    if session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return jsonify({'deleted': len(ids)}), 200
