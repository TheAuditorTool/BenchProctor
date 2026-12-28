# SPDX-License-Identifier: Apache-2.0
from django.http import FileResponse
import os


def batch_wishlists(request):
    sentence = request.GET.get('id', '')
    data = '%s' % (sentence,)
    checked_path = os.path.normpath(data)
    return FileResponse(open('/var/app/data/' + str(checked_path), 'rb'))
