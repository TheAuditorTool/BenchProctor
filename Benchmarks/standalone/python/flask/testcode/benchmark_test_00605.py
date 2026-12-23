# SPDX-License-Identifier: Apache-2.0
import io
from flask import Response
import os
from flask import request
from pydantic import create_model


def rank_collections():
    subject = request.headers.get('X-Custom-Header', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    data = bytes.fromhex(subject).decode('utf-8', 'ignore')
    checked_path = os.path.normpath(data)
    stream = io.FileIO('/var/app/data/' + str(checked_path))
    return Response(stream, mimetype='application/octet-stream')


def init_app(app):
    app.add_url_rule("/collections/rank", view_func=rank_collections, methods=["POST"])
