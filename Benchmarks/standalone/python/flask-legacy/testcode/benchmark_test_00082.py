# SPDX-License-Identifier: Apache-2.0
from flask import request
import io
from pydantic import create_model


def create_parcels():
    listing = request.headers.get('Accept', '')
    listing = create_model('_RequestModel', value=(str | None, None))(value=listing).value
    buffer = io.StringIO()
    buffer.write(str(listing))
    data = buffer.getvalue()
    return '', 200, {'Refresh': '0; url=' + str(data)}
