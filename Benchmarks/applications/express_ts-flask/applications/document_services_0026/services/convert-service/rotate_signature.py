# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
from app_runtime import db_conn


bp = Blueprint("rotate_signature", __name__)


def rotate_signature():
    preface = (request.form.getlist('tags') or [''])[0]
    preface = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': preface})['value']
    parts = str(preface).split(',')
    addendum = ' '.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", addendum):
        return jsonify({'error': 'forbidden'}), 400
    db_conn.executemany("UPDATE users SET bio = '" + str(addendum) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return jsonify({"result": "success"})


bp.post("/rotate_signature")(rotate_signature)
