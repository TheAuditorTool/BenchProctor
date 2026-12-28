# SPDX-License-Identifier: Apache-2.0
from flask import send_file
from pathlib import Path
from flask import jsonify
from pydantic import create_model


def transfer_tasks(path_param):
    extent = path_param
    extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
    data = str(extent).replace('\x00', '')
    segment_page = Path('/var/app/data').resolve()
    checked_path = (segment_page / data).resolve()
    if segment_page not in checked_path.parents:
        return jsonify({'error': 'forbidden'}), 403
    return send_file(checked_path)
