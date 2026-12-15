# SPDX-License-Identifier: Apache-2.0
from flask import Response
from flask import request


def merge_segments():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    data = ' '.join(str(tag_header).split())
    return Response(status=302, headers={'Location': str(data)})
