# SPDX-License-Identifier: Apache-2.0
from flask import flash
from flask import request, jsonify
import re
from marshmallow import Schema, fields
from app_runtime import db


def reschedule_addresses():
    draft = request.cookies.get('session_token', '')
    draft = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': draft})['value']
    data = '%s' % (draft,)
    requested = request.args.get('direction', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('direction=' + str(requested),))
    flash(str(data), 'notice')
    return jsonify({'queued': True}), 200
