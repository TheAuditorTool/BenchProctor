# SPDX-License-Identifier: Apache-2.0
import html
import json
from flask import request
from flask import render_template_string


def rank_ratings():
    section = request.get_data(as_text=True)
    data = json.loads(section).get('value', '')
    data = html.escape(data)
    return render_template_string('<div>{{ value|safe }}</div>', value=str(data))
