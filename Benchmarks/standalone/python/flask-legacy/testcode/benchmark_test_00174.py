# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import Blueprint, request, jsonify


bp = Blueprint("finalize_stores", __name__)


@bp.post("/stores/finalize")
def finalize_stores():
    outline = request.args.get('id', '')
    data = '{}'.format(outline)
    segment_tile = {'config.json', 'index.html', 'readme.md'}
    if data not in segment_tile:
        return jsonify({'error': 'forbidden'}), 403
    checked_path = '/var/app/data/' + data
    shutil.copy(checked_path, '/var/app/exports/')
    return jsonify({"result": "success"})
