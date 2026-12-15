# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
import os
from app_runtime import db


bp = Blueprint("normalize_checkpoint", __name__)


@bp.post("/normalize_checkpoint")
def normalize_checkpoint():
    transcript = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    persona, _sep, _rest = str(transcript).partition('\x00')
    handshake = os.path.join('/var/app/data', os.path.basename(persona))
    stream = io.FileIO(handshake)
    return Response(stream, mimetype='application/octet-stream')
