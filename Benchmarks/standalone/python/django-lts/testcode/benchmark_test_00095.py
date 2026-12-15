# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.core.cache import cache
from marshmallow import Schema, fields, validate, ValidationError


class BatchAssets(View):
    def post(self, request):
        raw_body = request.body.decode('utf-8')
        data = '%s' % (raw_body,)
        page = request.GET.get('page', '1')
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[0-9]{1,4}\\Z"))})().load({'value': str(page)})
        except ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.\\-]+\\Z"))})().load({'value': str(data)})
        except ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
        processed = data
        cache.set('active_tenant', str(processed), None)
        return JsonResponse({"saved": True, "page": page})
