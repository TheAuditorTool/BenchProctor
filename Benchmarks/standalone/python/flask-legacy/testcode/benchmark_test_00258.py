# SPDX-License-Identifier: Apache-2.0
import io
from flask import Response
import os
from flask import request


def review_venues():
    tile = request.get_data(as_text=True)
    data = tile.decode('utf-8', 'ignore') if isinstance(tile, bytes) else tile
    checked_path = os.path.normpath(data)
    stream = io.FileIO('/var/app/data/' + str(checked_path))
    return Response(stream, mimetype='application/octet-stream')


def init_app(app):
    app.add_url_rule("/venues/review", view_func=review_venues, methods=["POST"])
