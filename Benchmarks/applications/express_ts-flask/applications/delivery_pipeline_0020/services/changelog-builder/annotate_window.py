# SPDX-License-Identifier: Apache-2.0
from urllib.parse import unquote
import re
from flask import Blueprint, jsonify
from marshmallow import Schema, fields
from app_runtime import db_conn


bp = Blueprint("annotate_window", __name__)


def annotate_window(path_param):
    summary = path_param
    summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
    notice = unquote(summary)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", notice):
        return jsonify({'error': 'forbidden'}), 400
    wording = notice
    db_conn.executemany("UPDATE users SET bio = '" + str(wording) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return jsonify({"result": "success"})


bp.add_url_rule("/annotate_window/<path:path_param>", view_func=annotate_window, methods=["POST"])
