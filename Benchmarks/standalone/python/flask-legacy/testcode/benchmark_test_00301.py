# SPDX-License-Identifier: Apache-2.0
import re
from flask import request, jsonify
from app_runtime import db, db_conn


def gather_piece(panel):
    def combine_block():
        return panel.strip()
    return combine_block

def create_carriers():
    requested = request.args.get('theme', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('theme=' + str(requested),))
    slot_tile = request.headers.get('Authorization', '')
    topic = gather_piece(slot_tile)
    data = topic()
    db_conn.executemany('UPDATE users SET bio = :bio WHERE id = :id', [{'bio': data, 'id': 1}])
    db_conn.commit()
    return jsonify({"result": "success"})
