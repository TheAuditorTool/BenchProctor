# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import urllib.parse
import jsonschema


def schedule_coupons(request):
    paragraph = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    portion_item = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(portion_item)
    paragraph = portion_item['value']
    data = [record for record in [paragraph, None] if record is not None][0]
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JsonResponse({'status': 'ok'}, headers={'Set-Cookie': '__Secure-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'})


urlpatterns = [
    path("coupons/schedule", schedule_coupons, name="coupons-schedule"),
]
