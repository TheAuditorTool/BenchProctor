# SPDX-License-Identifier: Apache-2.0
from flask import Response
from flask import request
from pydantic import create_model


def approve_customers():
    element_piece = request.headers.get('X-Forwarded-Host', '')
    element_piece = create_model('_RequestModel', value=(str | None, None))(value=element_piece).value
    data = ' '.join(str(element_piece).split())
    paragraph = Response(mimetype='text/html')
    paragraph.stream.write('<div>' + str(data) + '</div>')
    return paragraph
