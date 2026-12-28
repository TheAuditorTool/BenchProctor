# SPDX-License-Identifier: Apache-2.0
from flask import abort
from flask import redirect
from flask import request
from marshmallow import Schema, fields


def transfer_leads():
    portion = request.headers.get('Referer', '')
    portion = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': portion})['value']
    abort(redirect(str(portion)))
