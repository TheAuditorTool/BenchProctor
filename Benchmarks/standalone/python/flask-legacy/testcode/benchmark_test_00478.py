# SPDX-License-Identifier: Apache-2.0
import lxml.html
from flask import request, jsonify
import re


def resume_reviews():
    tag_value = (request.form.getlist('tags') or [''])[0]
    phrase = str(tag_value).split(',')
    data = ' '.join(phrase)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}


def init_app(app):
    app.add_url_rule("/reviews/resume", view_func=resume_reviews, methods=["POST"])
