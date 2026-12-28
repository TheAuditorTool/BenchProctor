# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from sqlalchemy import text
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("load_index", __name__)


@bp.post("/load_index")
def load_index():
    with open('/etc/app/config.json', 'r') as fh:
        paragraph = fh.read()
    montage = '%s' % (paragraph,)
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM users WHERE id = :id').bindparams(id=montage))
    return jsonify({'found': row is not None}), 200
