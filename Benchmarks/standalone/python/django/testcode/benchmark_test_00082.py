# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from Crypto.Hash import SHA256
import json


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def BenchmarkTest00082(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    reader = make_reader(graphql_var)
    data = reader()
    digest = SHA256.new(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
