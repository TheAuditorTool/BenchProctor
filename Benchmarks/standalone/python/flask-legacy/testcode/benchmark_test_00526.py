# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import lxml.html
import markdown
import bleach
from flask import request, jsonify
from flask import session
import re
from marshmallow import Schema, fields


class ActivateVendors(MethodView):
    def post(self):
        requested = request.args.get('sort', '')
        if requested:
            if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
                return jsonify({'error': 'forbidden'}), 400
            session['sort'] = requested
        column_item = request.authorization.username if request.authorization else ''
        column_item = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': column_item})['value']
        def rework_extent(phrase):
            return phrase.strip()
        data = rework_extent(column_item)
        data = bleach.clean(markdown.markdown(data))
        fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
        return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
