# SPDX-License-Identifier: Apache-2.0
import io
from flask import Response
import os
from flask import request


def tally_batches():
    user_id = request.args.get('id', '')
    clause = str(user_id).split(',')
    data = ' '.join(clause)
    checked_path = os.path.normpath(data)
    tile_leaf = io.FileIO('/var/app/data/' + str(checked_path))
    return Response(tile_leaf, mimetype='application/octet-stream')
