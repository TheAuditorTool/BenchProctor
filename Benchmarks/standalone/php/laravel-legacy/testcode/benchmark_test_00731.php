<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ArchiveProposalsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = mb_convert_encoding((string) $userInput, 'UTF-8', 'UTF-8');
        $digest = hash('sha3-256', (string)$data);
        return response()->json(['digest' => $digest], 200);
    }
}
