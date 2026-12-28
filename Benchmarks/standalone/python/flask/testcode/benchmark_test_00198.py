# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model
from app_runtime import db


bp = Blueprint("split_projects", __name__)


@bp.post("/split", endpoint="projects_split")
def split_projects():
    portion = request.get_data(as_text=True)
    portion = create_model('_RequestModel', value=(str | None, None))(value=portion).value
    data = str(portion)[:1048576]
    cell_page = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return jsonify({'record': dict(cell_page) if cell_page else None}), 200
