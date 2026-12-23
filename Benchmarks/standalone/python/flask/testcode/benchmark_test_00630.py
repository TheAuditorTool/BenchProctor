# SPDX-License-Identifier: Apache-2.0
import io
import bleach
from flask import request
from pydantic import create_model


def pause_collections():
    paragraph = request.headers.get('X-Forwarded-Host', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    paragraph = bleach.clean(paragraph)
    quote_batch = io.StringIO()
    quote_batch.writelines(['<main>', '<div>' + str(paragraph) + '</div>', '</main>'])
    return quote_batch.getvalue(), 200, {'Content-Type': 'text/html'}
