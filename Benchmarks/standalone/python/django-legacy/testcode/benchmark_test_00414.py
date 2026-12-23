# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree
import re
import json
from pydantic import create_model


def merge_credits(request):
    portion = json.loads(request.body or b'{}').get('payload', '')
    portion = create_model('_RequestModel', value=(str | None, None))(value=portion).value
    title_piece = str(portion).split(',')
    data = ' '.join(title_piece)
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({'found': bool(matches)}, status=200)


urlpatterns = [
    path("credits/merge", merge_credits, name="credits-merge"),
]
