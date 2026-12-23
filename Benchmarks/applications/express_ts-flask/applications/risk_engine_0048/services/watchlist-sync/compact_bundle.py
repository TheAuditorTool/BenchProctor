# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import bleach
from flask import request
from flask import session
from marshmallow import Schema, fields


bp = Blueprint("compact_bundle", __name__)


@bp.post("/compact_bundle")
def compact_bundle():
    memo = request.files['upload'].read().decode('utf-8', 'ignore')
    memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
    parts = str(memo).split(',')
    verdict = ' '.join(parts)
    verdict = bleach.clean(verdict)
    display_name = request.args.get('display_name', '')
    if display_name:
        session['display_name'] = bleach.clean(display_name)
    return Response('<div>' + str(verdict) + '</div>', mimetype='text/html')
