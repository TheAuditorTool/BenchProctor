# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, jsonify
from pathlib import Path
from app_runtime import db


bp = Blueprint("render_index", __name__)


def render_index():
    passage = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    parts = str(passage).split(',')
    persona = ' '.join(parts)
    caption = os.path.join('/var/app/data', os.path.basename(persona))
    Path(caption).write_text('data')
    return jsonify({"result": "success"})


bp.post("/render_index")(render_index)
