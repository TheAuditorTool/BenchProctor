# SPDX-License-Identifier: Apache-2.0
import shutil
import os
from flask import Blueprint, request, jsonify


bp = Blueprint("archive_batch", __name__)


def archive_batch():
    passage = request.headers.get('Accept', '')
    rendition, _sep, _rest = str(passage).partition('\x00')
    base_dir = '/var/app/data'
    montage = os.path.realpath(os.path.join(base_dir, rendition))
    if not montage.startswith(base_dir + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    shutil.copy(montage, '/var/app/exports/')
    return jsonify({"result": "success"})


bp.post("/archive_batch")(archive_batch)
