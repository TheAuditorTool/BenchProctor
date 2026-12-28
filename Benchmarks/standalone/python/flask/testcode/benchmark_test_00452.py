# SPDX-License-Identifier: Apache-2.0
import hashlib
import io
from flask import request, jsonify
from marshmallow import Schema, fields


def detail_categories():
    portion = request.form.get('multipart_field', '')
    portion = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': portion})['value']
    def reshape_part(cell_sheet):
        yield cell_sheet
    data = next(reshape_part(portion))
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return jsonify({'digest': str(digest)}), 200


def init_app(app):
    app.add_url_rule("/categories/detail", view_func=detail_categories, methods=["POST"])
