# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema


def tally_wishlists(request, path_param):
    requested = request.GET.get('archived', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    column = path_param
    panel_row = {'value': column}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(panel_row)
    column = panel_row['value']
    settle_tile = lambda sentence: sentence.strip()
    data = settle_tile(column)
    exec(str(data))
    return JsonResponse({"saved": True, "archived": requested})
