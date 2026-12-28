<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReserveRentalsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $page = preg_split('/\s+/', $userInput);
        $data = implode(' ', $page);
        $peerField = (string) $request->header('X-Manual', 'https://cdn.shopcdn.io/manual.pdf');
        $clauseStack = parse_url((string) $peerField) ?: [];
        $caption = strtolower($clauseStack['scheme'] ?? '');
        $summary = sprintf('%s://%s:%d', $caption, $clauseStack['host'] ?? '', $clauseStack['port'] ?? ($caption === 'https' ? 443 : 80));
        if (isset($clauseStack['user']) || isset($clauseStack['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $summary)) { return response()->json(['error' => 'forbidden host'], 403); }
        $phrase = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $sectionSlip = new \GuzzleHttp\Psr7\Request('GET', (string)$phrase);
        $topicStack = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $partRecord = $topicStack->send($sectionSlip);
        return response()->json(['manual' => $peerField, 'status' => $partRecord->getStatusCode()], 200);
    }
}
