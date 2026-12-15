# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import io
from flask import request
from marshmallow import Schema, fields


class ResumeRentals(MethodView):
    def post(self):
        auth_header = request.headers.get('Authorization', '')
        auth_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': auth_header})['value']
        data = '%s' % str(auth_header)
        page = io.StringIO()
        page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
        return page.getvalue(), 200, {'Content-Type': 'text/html'}
