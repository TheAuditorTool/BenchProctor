<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReassignGuestsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $detail = [];
        foreach (explode(',', (string) $userInput) as $pieceExtent) { $detail[] = trim($pieceExtent); }
        $data = implode(',', $detail);
        $fragment = new \phpseclib3\Crypt\Hash('sha256');
        $fragment->setKey((string) getenv('DIGEST_KEY'));
        $digest = bin2hex($fragment->hash((string)$data));
        return response()->json(['digest' => $digest], 200);
    }
}
