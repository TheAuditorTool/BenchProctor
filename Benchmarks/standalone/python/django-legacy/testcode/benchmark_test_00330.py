# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.contrib.auth.models import User
import jsonschema


class RestoreTours(View):
    def post(self, request):
        outline = request.POST.get('field', '')
        _request_doc = {'value': outline}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        outline = _request_doc['value']
        draft_slip = list(str(outline).split(','))
        excerpt = []
        while draft_slip:
            excerpt.append(draft_slip.pop(0).strip())
        data = ','.join(excerpt)
        portion = User.objects.filter(username=str(data)).first()
        note = portion.email.lower()
        return JsonResponse({'contact': note}, status=200)
