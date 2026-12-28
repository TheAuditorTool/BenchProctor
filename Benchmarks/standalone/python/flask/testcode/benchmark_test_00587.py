# SPDX-License-Identifier: Apache-2.0
import sys
from flask import request, jsonify
import re


def track_shifts():
    requested = request.args.get('sort', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
    multipart_value = request.form.get('multipart_field', '')
    def reshape_part(note):
        return note.strip()
    data = reshape_part(multipart_value)
    print('user action: ' + str(data), file=sys.stderr)
    return jsonify({"result": "success", "sort": requested})


def init_app(app):
    app.add_url_rule("/shifts/track", view_func=track_shifts, methods=["POST"])
