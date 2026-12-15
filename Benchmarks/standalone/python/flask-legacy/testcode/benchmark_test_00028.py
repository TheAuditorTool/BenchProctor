# SPDX-License-Identifier: Apache-2.0
from flask import Response


def lock_facilities(path_param):
    path_value = path_param
    strip_value = lambda v: v.strip()
    data = strip_value(path_value)
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(data) + '</div>')
    return resp
