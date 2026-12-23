# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
from app_runtime import db_conn


bp = Blueprint("detail_rewards", __name__)


@bp.post("/detail", endpoint="rewards_detail")
def detail_rewards():
    requested = request.args.get('product', '')
    if requested:
        requested = [row['title'] for row in db_conn.execute('SELECT title FROM articles WHERE id = :id', {'id': requested})]
    caption = request.headers.get('User-Agent', '')
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    data = str(caption).replace('\x00', '')
    try:
        data = int(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    db_conn.executemany('UPDATE users SET locked = 1 WHERE id = ' + str(data), [()])
    db_conn.commit()
    return jsonify({"result": "success", "product": requested})
