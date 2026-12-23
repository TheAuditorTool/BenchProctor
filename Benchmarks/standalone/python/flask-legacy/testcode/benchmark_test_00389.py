# SPDX-License-Identifier: Apache-2.0
import shutil
from pathlib import Path
from flask import request, jsonify
from marshmallow import Schema, fields


def review_courses():
    quote = request.headers.get('X-Forwarded-Host', '')
    quote = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': quote})['value']
    data = ','.join(map(str.strip, str(quote).split(',')))
    detail_line = Path('/var/app/data').resolve()
    checked_path = (detail_line / data).resolve()
    if detail_line not in checked_path.parents:
        return jsonify({'error': 'forbidden'}), 403
    shutil.copy(checked_path, '/var/app/exports/')
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/courses/review", view_func=review_courses, methods=["POST"])
