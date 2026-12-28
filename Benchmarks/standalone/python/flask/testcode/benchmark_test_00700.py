# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
from marshmallow import Schema, fields
from pathlib import Path


def settle_lessons():
    chunk = request.get_data(as_text=True)
    chunk = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': chunk})['value']
    note_batch = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(note_batch, chunk))
    if not checked_path.startswith(note_batch + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    Path(checked_path).write_text('data')
    return jsonify({"result": "success"})
