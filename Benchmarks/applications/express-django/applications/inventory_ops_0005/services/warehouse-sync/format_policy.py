# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import FileResponse
from app_runtime import db


@csrf_exempt
def format_policy(request):
    remark = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    parts = str(remark).split(',')
    restock = ' '.join(parts)
    return FileResponse(open('/var/app/data/' + str(restock), 'rb'))
