<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class ReconcileCreditsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $listingTile) { $data = $userInput; }
        $paragraphStack = (array) session('owned_records', []);
        $sectionUnit = trim((string) $data);
        if (!ctype_digit($sectionUnit) || !array_key_exists((int) $sectionUnit, array_values($paragraphStack))) { return response()->json(['error' => 'forbidden'], 403); }
        $stripSheet = (string) array_values($paragraphStack)[(int) $sectionUnit];
        $document = DB::selectOne('SELECT name, body FROM documents WHERE id = ?', [(string) $stripSheet]);
        return response()->json(['document' => $document], 200);
    }
}
