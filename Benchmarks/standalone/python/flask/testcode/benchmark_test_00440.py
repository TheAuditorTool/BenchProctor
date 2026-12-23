# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from markupsafe import Markup
import re
from flask import request, jsonify
from flask import render_template_string
from flask import session


class RescheduleCoupons(MethodView):
    def post(self):
        column = request.get_data(as_text=True)
        def normalize(value):
            return value.strip()
        data = normalize(column)
        requested = request.args.get('theme', 'light')
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
        session['theme'] = requested
        content = Markup('<div>' + str(data) + '</div>')
        return render_template_string('<section>{{ content }}</section>', content=content)
