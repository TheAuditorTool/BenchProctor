<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SubmitCategoriesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $quote = preg_split('/\s+/', $userInput);
        $data = implode(' ', $quote);
        $noticeRecord = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($noticeRecord === '') { return response()->json(['error' => 'payload signing is not configured'], 503); }
        $passageTile = (string) $data;
        $excerptPage = strrpos($passageTile, '.');
        $listingRecord = $excerptPage ? substr($passageTile, 0, $excerptPage) : '';
        $itemCard = rtrim(strtr(base64_encode(hash_hmac('sha256', $listingRecord, $noticeRecord, true)), '+/', '-_'), '=');
        if ($listingRecord === '' || !hash_equals($itemCard, rtrim(substr($passageTile, $excerptPage + 1), '='))) { return response()->json(['error' => 'payload signature mismatch'], 403); }
        unserialize($listingRecord);
        return response()->json(['ok' => 1]);
    }
}
