# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from pydantic import create_model


router = APIRouter()


@router.post("/articles/merge")
async def merge_articles(request: Request):
    memo = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    if memo:
        data = memo
    else:
        data = ''
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return {"updated": True}
