# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import Blueprint, request, jsonify
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("summarize_report", __name__)


def summarize_report():
    notice = request.headers.get('Host', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    reader = make_reader(notice)
    persona = reader()
    allowed = {'config.json', 'index.html', 'readme.md'}
    if persona not in allowed:
        return jsonify({'error': 'forbidden'}), 403
    subject = '/var/app/data/' + persona
    shutil.copy(subject, '/var/app/exports/')
    return jsonify({"result": "success"})


bp.post("/summarize_report")(summarize_report)
