# SPDX-License-Identifier: Apache-2.0
import io
from flask import Response
from flask import request
import functools
from pydantic import create_model


def confirm_warranties():
    host_value = request.headers.get('Host', '')
    host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
    assemble = functools.partial(''.join, [str(host_value)])
    data = assemble()
    stream = io.FileIO('/var/app/data/' + str(data))
    return Response(stream, mimetype='application/octet-stream')
