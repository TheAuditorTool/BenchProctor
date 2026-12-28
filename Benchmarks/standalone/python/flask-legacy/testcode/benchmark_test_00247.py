# SPDX-License-Identifier: Apache-2.0
from flask import Response
from flask import request


def submit_suppliers():
    sample = request.headers.get('Referer', '')
    data, listing_leaf, page = str(sample).partition('\x00')
    data = str(data).replace("<script", "")
    return Response('<div>' + str(data) + '</div>', mimetype='text/html')
