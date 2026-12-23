# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
from pydantic import create_model


class DuplicateBatches(View):
    def post(self, request):
        strip = request.META.get('HTTP_X_FORWARDED_FOR', '')
        strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
        data = f'{strip!s}'
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        code = compile(str(data), '<rule>', 'exec')
        exec(code)
        return JsonResponse({"saved": True})
