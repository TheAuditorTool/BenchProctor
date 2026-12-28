# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from flask import make_response
from flask import request, jsonify
from app_runtime import db


def rank_courses():
    content = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:rank_courses',)) or {'value': ''})['value']
    data = ','.join(map(str.strip, str(content).split(',')))
    encoded_session = urllib.parse.quote(str(data), safe='')
    return make_response(jsonify({'status': 'ok'}), 200, {'Set-Cookie': '__Host-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'})


def store_rank_courses():
    segment_card = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:rank_courses', segment_card))
    return jsonify({'saved': True}), 200
