# SPDX-License-Identifier: Apache-2.0
import shutil
import re
from flask import Blueprint, jsonify
from app_runtime import db


bp = Blueprint("archive_rendition", __name__)


def archive_rendition():
    footnote = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    def normalize(value):
        return value.strip()
    montage = normalize(footnote)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", montage):
        return jsonify({'error': 'forbidden'}), 400
    rendition = montage
    shutil.copy('/var/app/data/' + str(rendition), '/var/app/exports/')
    return jsonify({"result": "success"})


bp.add_url_rule("/archive_rendition", view_func=archive_rendition, methods=["POST"])
