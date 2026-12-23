<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class NotifyGrantsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = ($userInput !== null) ? $userInput : '';
        $peerField = (string) $request->query('tag', 'general');
        $card = escapeshellarg((string)$peerField);
        exec('logger -t tag -- ' . $card);
        $sentencePart = escapeshellarg((string)$data);
        exec('tar -czf /tmp/backup.tgz -- ' . (string)$sentencePart);
        return response()->json(['ok' => 1]);
    }
}
