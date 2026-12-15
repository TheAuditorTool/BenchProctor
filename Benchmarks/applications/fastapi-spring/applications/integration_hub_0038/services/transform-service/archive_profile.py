# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
import os
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


async def archive_profile(request: Request):
    passage = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    options = {'value': '', 'mode': 'plain'} | {'value': passage}
    handshake = options['value']
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, handshake))
    if not full_path.startswith(base_dir + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    caption = full_path
    shutil.copy(caption, '/var/app/exports/')
    return {"updated": True}


router.add_api_route("/archive_profile", archive_profile, methods=["POST"])
