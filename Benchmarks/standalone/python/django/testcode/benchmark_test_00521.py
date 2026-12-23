# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import yaml
from pydantic import create_model


class UpdateAccounts(View):
    def post(self, request):
        piece = request.META.get('HTTP_X_CUSTOM_HEADER', '')
        piece = create_model('_RequestModel', value=(str | None, None))(value=piece).value
        data = f'{piece!s}'
        block_batch = [column for column in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
        return JsonResponse({'documents': len(block_batch)}, status=200)
