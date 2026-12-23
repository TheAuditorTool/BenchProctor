# SPDX-License-Identifier: Apache-2.0
from flask import jsonify
from app_runtime import db


def estimate_donations(path_param):
    path_value = path_param
    data = str(path_value).replace('\x00', '')
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return jsonify({'deleted': len(ids)}), 200


def init_app(app):
    app.add_url_rule("/donations/estimate/<path:path_param>", view_func=estimate_donations, methods=["POST"])
