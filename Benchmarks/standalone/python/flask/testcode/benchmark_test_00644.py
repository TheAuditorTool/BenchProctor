# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request


class DetailTrainings(MethodView):
    def post(self):
        listing = request.headers.get('User-Agent', '')
        extent_row = str(listing).split(',')
        data = ' '.join(extent_row)
        data = str(data).replace("<script", "")
        return '<div>' + str(data) + '</div>'
