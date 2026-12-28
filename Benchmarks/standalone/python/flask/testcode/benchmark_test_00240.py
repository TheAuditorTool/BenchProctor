# SPDX-License-Identifier: Apache-2.0
import io
from flask import Response
import os
from pydantic import create_model


def schedule_reviews(path_param):
    entry = path_param
    entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
    data = str(entry).replace('\x00', '')
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    content_slip = io.FileIO(checked_path)
    return Response(content_slip, mimetype='application/octet-stream')


def init_app(app):
    app.add_url_rule("/reviews/schedule/<path:path_param>", view_func=schedule_reviews, methods=["POST"])
