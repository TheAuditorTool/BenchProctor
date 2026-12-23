# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request


class ActivateBookings(MethodView):
    def post(self):
        phrase = request.headers.get('User-Agent', '')
        phrase = str(phrase).replace("<script", "")
        return '<div>' + str(phrase) + '</div>'
