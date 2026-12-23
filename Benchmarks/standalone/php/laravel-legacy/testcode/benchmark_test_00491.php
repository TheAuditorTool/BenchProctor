<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TransferJobsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = ($userInput !== null) ? $userInput : '';
        $peerField = (string) $request->header('X-Attachment', 'readme.md');
        $peerCheckedPath = '/var/app/data/' . basename($peerField);
        $moved = rename('/var/app/uploads/incoming.tmp', '/var/app/data/' . (string)$data);
        return response()->json(['attachment' => is_file($peerCheckedPath), 'moved' => $moved], 200);
    }
}
