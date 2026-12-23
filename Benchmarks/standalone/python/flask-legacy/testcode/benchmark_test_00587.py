# SPDX-License-Identifier: Apache-2.0
import re
from flask import request, jsonify
from app_runtime import db, db_conn


def adapt_unit(card):
    def deliver_leaf():
        return card.strip()
    return deliver_leaf

def price_locations():
    requested = request.args.get('theme', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('theme=' + str(requested),))
    part_record = request.headers.get('Authorization', '')
    topic = adapt_unit(part_record)
    data = topic()
    db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return jsonify({"result": "success"})
