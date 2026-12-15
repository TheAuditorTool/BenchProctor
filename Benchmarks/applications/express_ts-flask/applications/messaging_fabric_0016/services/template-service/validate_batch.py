# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
import os


bp = Blueprint("validate_batch", __name__)


def validate_batch():
    transcript = os.environ.get('MESSAGING_INPUT_0016', '')
    bulletin = '%s' % (transcript,)
    caption = os.path.join('/var/app/data', os.path.basename(bulletin))
    return send_file(caption)


bp.post("/validate_batch")(validate_batch)
