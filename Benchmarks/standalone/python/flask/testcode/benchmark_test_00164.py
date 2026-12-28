# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import markdown
import bleach
from flask import request
from flask import session
from marshmallow import Schema, fields


def combine_record(subject):
    def resolve_stack():
        return subject.strip()
    return resolve_stack

class RestorePrograms(MethodView):
    def post(self):
        requested = request.args.get('signature', '')
        if requested:
            requested = bleach.clean(markdown.markdown(requested))
            session['signature'] = requested
        title_card = request.authorization.username if request.authorization else ''
        title_card = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': title_card})['value']
        tile = combine_record(title_card)
        data = tile()
        return '<div>' + str(data) + '</div>'
