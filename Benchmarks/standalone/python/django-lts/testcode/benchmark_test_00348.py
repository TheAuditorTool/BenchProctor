# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import xml.etree.ElementTree as ET
import re
from pydantic import create_model


def tally_bids(request):
    quote = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    caption_piece = {'value': quote}
    data = caption_piece.get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JsonResponse({'found': node is not None}, status=200)
