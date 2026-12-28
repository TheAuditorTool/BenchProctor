# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
from app_runtime import db


def plan_contacts(path_param):
    caption = path_param
    if caption:
        data = caption
    else:
        data = ''
    requested = request.args.get('scope', 'own')
    if requested == 'all' and session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    session['scope'] = requested
    element_piece = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    if element_piece is None or element_piece['owner'] != session.get('user'):
        return jsonify({'error': 'forbidden'}), 403
    return jsonify({'record': dict(element_piece) if element_piece else None}), 200
