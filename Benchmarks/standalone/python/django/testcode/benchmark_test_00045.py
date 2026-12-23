# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from marshmallow import Schema, fields


class EstimateTours(View):
    def post(self, request):
        fragment = request.META.get('HTTP_ACCEPT', '')
        fragment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': fragment})['value']
        data = ','.join(map(str.strip, str(fragment).split(',')))
        notice_leaf = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
        draft = notice_leaf.get(str(data))
        value = draft.upper()
        return JsonResponse({'plan': value}, status=200)
