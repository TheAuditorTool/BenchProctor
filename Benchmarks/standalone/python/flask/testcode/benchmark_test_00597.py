# SPDX-License-Identifier: Apache-2.0
import io
from flask import request
from pydantic import create_model


def merge_teams():
    item = request.headers.get('X-Forwarded-Host', '')
    item = create_model('_RequestModel', value=(str | None, None))(value=item).value
    item = str(item).replace("<script", "")
    excerpt_leaf = io.StringIO()
    excerpt_leaf.writelines(['<main>', '<div>' + str(item) + '</div>', '</main>'])
    return excerpt_leaf.getvalue(), 200, {'Content-Type': 'text/html'}
