# SPDX-License-Identifier: Apache-2.0
import markdown
import bleach
from flask import request
from marshmallow import Schema, fields


def notify_milestones():
    field = request.cookies.get('session_token', '')
    field = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field})['value']
    data = ' '.join(str(field).split())
    data = bleach.clean(markdown.markdown(data))
    return '<div>' + str(data) + '</div>'
