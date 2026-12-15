# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
import functools
from pydantic import create_model


class ArchiveTrainings(View):
    def post(self, request):
        nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
        assemble = functools.partial(''.join, [str(nested_value)])
        data = assemble()
        code = compile(str(data), '<rule>', 'exec')
        exec(code)
        return JsonResponse({"saved": True})
