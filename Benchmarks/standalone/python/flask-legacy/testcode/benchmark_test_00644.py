# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import re


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def activate_expenses():
    tag_value = (request.form.getlist('tags') or [''])[0]
    reader = make_reader(tag_value)
    data = reader()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    return '<div>' + str(processed) + '</div>'
