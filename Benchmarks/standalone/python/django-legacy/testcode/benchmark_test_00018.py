# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import socket
import urllib.parse


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def BenchmarkTest00018(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    reader = make_reader(graphql_var)
    data = reader()
    s = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    s.close()
    return JsonResponse({"saved": True})
