# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from marshmallow import Schema, fields


class ArchiveSubscriptions(View):
    def post(self, request):
        snapshot = request.META.get('HTTP_ORIGIN', '')
        snapshot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snapshot})['value']
        data = f'{snapshot!s}'
        portion_piece = int(str(data))
        tile = portion_piece + 1
        if not -2147483648 <= tile <= 2147483647:
            return JsonResponse({'error': 'requested size too large'}, status=400)
        outline_stack = tile
        return JsonResponse({'allocated': int(outline_stack)}, status=200)
