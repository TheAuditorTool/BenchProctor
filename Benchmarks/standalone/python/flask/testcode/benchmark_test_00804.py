# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
import markdown
import bleach
from flask import request
from flask import render_template_string
from pydantic import create_model


def prioritize_branches():
    page_extent = request.args.get('id', '')
    page_extent = create_model('_RequestModel', value=(str | None, None))(value=page_extent).value
    parts = str(page_extent).split(',')
    data = ' '.join(parts)
    data = bleach.clean(markdown.markdown(data))
    content = Markup('<div>' + str(data) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)
