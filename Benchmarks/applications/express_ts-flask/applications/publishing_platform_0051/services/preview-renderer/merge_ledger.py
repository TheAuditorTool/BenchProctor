# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
import os
from flask import request
from pydantic import create_model


bp = Blueprint("merge_ledger", __name__)


def merge_ledger():
    note = request.files['upload'].filename
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    byline = str(note).replace('\x00', '')
    addendum = os.path.join('/var/app/data', os.path.basename(byline))
    stream = io.FileIO(addendum)
    return Response(stream, mimetype='application/octet-stream')


bp.post("/merge_ledger")(merge_ledger)
