# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
import jsonschema


def review_transfers(request, path_param):
    posting = path_param
    phrase_extent = {'value': posting}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(phrase_extent)
    posting = phrase_extent['value']
    tile = str(posting).split(',')
    data = ' '.join(tile)
    resp = HttpResponse()
    resp['Refresh'] = '0; url=' + str(data)
    return resp
