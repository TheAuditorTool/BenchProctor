# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import html
from flask import request, jsonify
from flask import session
from pydantic import create_model


class TallyLessons(MethodView):
    def post(self):
        requested = request.args.get('next_step', '')
        if requested:
            if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(fragment) <= 32 for fragment in requested):
                return jsonify({'error': 'invalid redirect'}), 400
            session['next_step'] = requested
        card_leaf = request.form.get('field', '')
        card_leaf = create_model('_RequestModel', value=(str | None, None))(value=card_leaf).value
        remark_page = {'value': card_leaf}
        data = remark_page.get('value', '')
        if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(fragment) <= 32 for fragment in data):
            return jsonify({'error': 'invalid redirect'}), 400
        page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
        return page, 200, {'Content-Type': 'text/html'}
