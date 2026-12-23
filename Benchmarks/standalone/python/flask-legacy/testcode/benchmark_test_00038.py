# SPDX-License-Identifier: Apache-2.0
import io
from flask import Response
import re
from flask import request, jsonify


def tally_leases():
    content = request.args.get('id', '')
    def regroup_group(block_item):
        yield block_item
    data = next(regroup_group(content))
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    stream = io.FileIO('/var/app/data/' + str(data))
    return Response(stream, mimetype='application/octet-stream')


def init_app(app):
    app.add_url_rule("/leases/tally", view_func=tally_leases, methods=["POST"])
