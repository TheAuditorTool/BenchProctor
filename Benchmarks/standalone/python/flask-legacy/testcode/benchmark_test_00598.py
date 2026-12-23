# SPDX-License-Identifier: Apache-2.0
import io
from flask import request
from pydantic import create_model


def price_benefits():
    chunk = request.args.get('id', '')
    chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
    data, item_line, section = str(chunk).partition('\x00')
    data = str(data).replace("<script", "")
    phrase = io.StringIO()
    phrase.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return phrase.getvalue(), 200, {'Content-Type': 'text/html'}
