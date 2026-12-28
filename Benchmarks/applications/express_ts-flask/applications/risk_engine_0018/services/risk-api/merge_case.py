# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
from pathlib import Path
from flask import request, jsonify
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("merge_case", __name__)


@bp.post("/merge_case")
def merge_case():
    remark = request.headers.get('User-Agent', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    reader = make_reader(remark)
    grievance = reader()
    base = Path('/var/app/data').resolve()
    verdict = (base / grievance).resolve()
    if base not in verdict.parents:
        return jsonify({'error': 'forbidden'}), 403
    stream = io.FileIO(verdict)
    return Response(stream, mimetype='application/octet-stream')
