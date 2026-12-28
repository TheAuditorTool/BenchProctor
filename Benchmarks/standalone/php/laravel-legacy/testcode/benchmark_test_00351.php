<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PublishProposalsController
{
    public function publishProposals(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $card = preg_split('/\s+/', $userInput);
        $data = implode(' ', $card);
        $upload = $request->file((string)$data);
        $value = $upload?->getClientOriginalName() ?? '';
        return response()->json(['name' => $value], 200);
    }
}
