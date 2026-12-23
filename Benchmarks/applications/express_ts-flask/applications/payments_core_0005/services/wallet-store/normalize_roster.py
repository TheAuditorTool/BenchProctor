# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request
from marshmallow import Schema, fields


bp = Blueprint("normalize_roster", __name__)


def normalize_roster():
    transcript = request.files['upload'].read().decode('utf-8', 'ignore')
    transcript = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': transcript})['value']
    parts = str(transcript).split(',')
    disbursement = ' '.join(parts)
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(disbursement) + '</div>')
    return resp


bp.post("/normalize_roster")(normalize_roster)
