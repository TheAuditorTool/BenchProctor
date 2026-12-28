# SPDX-License-Identifier: Apache-2.0
import sys
from dataclasses import dataclass
from flask import request, jsonify
from pydantic import Field, ValidationError, create_model


@dataclass
class RosterPiece:
    payload: str
    content_type: str = 'text/plain'

def track_warranties():
    multipart_value = request.form.get('multipart_field', '')
    passage = RosterPiece(payload=multipart_value)
    data = passage.payload
    requested = request.args.get('page', '')
    if requested:
        try:
            create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.%\\-]+$")))(value=str(requested))
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
    print('user action: ' + str(data), file=sys.stderr)
    return jsonify({"result": "success", "page": requested})


def init_app(app):
    app.add_url_rule("/warranties/track", view_func=track_warranties, methods=["POST"])
