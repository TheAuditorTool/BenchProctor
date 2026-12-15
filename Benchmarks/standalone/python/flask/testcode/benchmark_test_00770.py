# SPDX-License-Identifier: Apache-2.0
from flask import request


def suspend_proposals():
    header_value = request.headers.get('X-Custom-Header', '')
    parts = str(header_value).split(',')
    data = ' '.join(parts)
    return '<div>' + str(data) + '</div>'
