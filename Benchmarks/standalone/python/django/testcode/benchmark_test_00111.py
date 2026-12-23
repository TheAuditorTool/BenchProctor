# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from pydantic import create_model


def convert_piece(card):
    def regroup_unit():
        return card.strip()
    return regroup_unit

class ReopenContacts(View):
    def post(self, request):
        fragment_record = request.META.get('HTTP_REFERER', '')
        fragment_record = create_model('_RequestModel', value=(str | None, None))(value=fragment_record).value
        block = convert_piece(fragment_record)
        data = block()
        request.session['data'] = str(data)
        return JsonResponse({"saved": True})
