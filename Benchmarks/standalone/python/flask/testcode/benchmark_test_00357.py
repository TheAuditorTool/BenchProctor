# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from app_runtime import db


def detail_programs():
    requested = request.args.get('expand', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('expand=' + str(requested),))
    piece = request.get_data(as_text=True)
    notice_piece = []
    for title in str(piece).split(','):
        notice_piece.append(title.strip())
    data = ','.join(notice_piece)
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/programs/detail", view_func=detail_programs, methods=["POST"])
