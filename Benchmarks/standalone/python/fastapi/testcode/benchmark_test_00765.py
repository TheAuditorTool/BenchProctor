# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import subprocess
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

async def detail_channels(request: Request):
    caption = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    reader = make_reader(caption)
    data = reader()
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return {"updated": True}
