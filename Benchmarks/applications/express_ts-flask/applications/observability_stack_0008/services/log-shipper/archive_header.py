# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
from flask import Blueprint, request, jsonify
from pydantic import create_model
from pathlib import Path


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("archive_header", __name__)


def archive_header():
    preface = request.headers.get('Referer', '')
    preface = create_model('_RequestModel', value=(str | None, None))(value=preface).value
    form = FormData(payload=preface)
    gauge = form.payload
    allowed = {'config.json', 'index.html', 'readme.md'}
    if gauge not in allowed:
        return jsonify({'error': 'forbidden'}), 403
    cohort = '/var/app/data/' + gauge
    Path(cohort).write_text('data')
    return jsonify({"result": "success"})


bp.post("/archive_header")(archive_header)
