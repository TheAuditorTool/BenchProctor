<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ArchiveContactsController
{
    public function archiveContacts(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $entry = [];
        foreach (explode(',', (string) $userInput) as $entryItem) { $entry[] = trim($entryItem); }
        $data = implode(',', $entry);
        $elementField = max(0, min((int)$data, 1048576));
        $requested = (int) $elementField;
        $allocated = (int) ($requested + 1);
        return response()->json(['allocated' => $allocated], 200);
    }
}
