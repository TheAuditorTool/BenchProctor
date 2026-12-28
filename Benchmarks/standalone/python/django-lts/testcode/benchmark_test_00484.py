# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from pydantic import create_model


def list_contracts(request, path_param):
    panel = path_param
    panel = create_model('_RequestModel', value=(str | None, None))(value=panel).value
    data = str(panel).replace('\x00', '')
    snapshot_group = '/var/app/data'
    cell_block = os.path.realpath(os.path.join(snapshot_group, data))
    if not cell_block.startswith(snapshot_group + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    os.unlink(cell_block)
    return JsonResponse({"saved": True})
