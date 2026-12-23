# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
from pydantic import create_model


def batch_workorders():
    row = request.headers.get('Referer', '')
    row = create_model('_RequestModel', value=(str | None, None))(value=row).value
    data = str(row)[:1048576]
    draft_batch = {'config.json', 'index.html', 'readme.md'}
    if data not in draft_batch:
        return jsonify({'error': 'forbidden'}), 403
    checked_path = '/var/app/data/' + data
    os.replace('/var/app/uploads/incoming.tmp', checked_path)
    return jsonify({"result": "success"})
