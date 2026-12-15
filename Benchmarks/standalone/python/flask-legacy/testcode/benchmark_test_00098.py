# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import request, jsonify
from pydantic import create_model


def lock_menus():
    tag_value = (request.form.getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    kind = 'json' if str(tag_value).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(tag_value).strip()
        case _:
            data = str(tag_value)
    digest = hashlib.new('md5', str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200


def init_app(app):
    app.add_url_rule("/menus/lock", view_func=lock_menus, methods=["POST"])
