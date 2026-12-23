# SPDX-License-Identifier: Apache-2.0
import html
from flask import request
from pydantic import create_model


def reopen_installments():
    cell = request.files['upload'].filename
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(cell), quote=True) + '">'
    return page, 200, {'Content-Type': 'text/html'}
