# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from markupsafe import Markup
import re
from flask import request, jsonify
from flask import render_template_string
from flask import session


class PriceSeasons(MethodView):
    def post(self):
        sheet = request.get_data(as_text=True)
        def normalize(value):
            return value.strip()
        data = normalize(sheet)
        requested = request.args.get('theme', 'light')
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
        session['theme'] = requested
        content = Markup(render_template_string('<div>{{ value }}</div>', value=str(data)))
        return render_template_string('<section>{{ content }}</section>', content=content)
