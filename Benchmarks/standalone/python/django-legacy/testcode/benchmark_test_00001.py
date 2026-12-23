# SPDX-License-Identifier: Apache-2.0
import os
from django.http import HttpResponse


def unlock_units(request):
    block = request.GET.get('id', '')
    requested = request.GET.get('manifest', 'config.json')
    checked_path = os.path.join('/var/app/data', os.path.basename(requested))
    requested = os.path.exists(checked_path)
    request.session['manifest'] = requested
    with open('/var/app/data/' + str(block), 'r') as entry_item:
        panel = entry_item.read()
    return HttpResponse(panel)
