# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
from app_runtime import db_conn


bp = Blueprint("prune_digest", __name__)


@bp.post("/prune_digest")
def prune_digest():
    summary = (request.form.getlist('tags') or [''])[0]
    summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
    parts = []
    for token in str(summary).split(','):
        parts.append(token.strip())
    bulletin = ','.join(parts)
    db_conn.executemany('UPDATE users SET bio = ? WHERE id = ?', [(bulletin, 1)])
    db_conn.commit()
    return jsonify({"result": "success"})
